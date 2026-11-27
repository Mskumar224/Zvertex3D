import { sendEmail } from '../lib/mailer.mjs';

import { randomUUID } from 'node:crypto';

const fail = (status, message) => {
  throw Object.assign(new Error(message), { status });
};

export const handler = async e => {
  try {
    const url = process.env.SUPABASE_URL?.trim().replace(/\/+$/, '');
    const key = process.env.SUPABASE_SECRET_KEY;
    const pub = process.env.SUPABASE_PUBLISHABLE_KEY;

    if (!url || !key || !pub) {
      fail(503, 'Backend configuration missing');
    }

    const call = async (
      path,
      {
        method = 'GET',
        body,
        token,
        publicKey = false,
        raw = false, contentType = "application/octet-stream"
      } = {}
    ) => {
      const k = publicKey ? pub : key;

      const r = await fetch(url + path, {
        method,
        headers: {
          apikey: k,
          ...(token ? { Authorization: 'Bearer ' + token } : {}),
          'Content-Type': raw
            ? contentType
            : 'application/json',
          Prefer: 'return=representation'
        },
        body:
          body === undefined
            ? undefined
            : raw
              ? body
              : JSON.stringify(body)
      });

      if (!r.ok) {
        const detail = await r.json().catch(() => null);

        console.error('Supabase request failed', {
          method,
          service: path.split('/')[1],
          status: r.status,
          code:
            typeof (detail?.error_code || detail?.code) === 'string' &&
            /^[a-zA-Z0-9_]{1,64}$/.test(detail.error_code || detail.code)
              ? (detail.error_code || detail.code)
              : undefined
        });

        fail(
          r.status === 401 ? 401 : r.status === 409 ? 409 : 400,
          'Operation could not be completed'
        );
      }

      return r.status === 204 ? null : r.json();
    };

    const db = (path, opts) => call('/rest/v1/' + path, opts);

    const p = e.path
      .replace(/^.*?\/(?:api|\.netlify\/functions\/api)(?=\/|$)/, '')
      .replace(/\/$/, '');

    const m = e.httpMethod;
    const b = e.body ? JSON.parse(e.body) : {};

    const token = (
      e.headers.authorization ||
      e.headers.Authorization ||
      ''
    ).replace(/^Bearer /, '');

    const shape = v => ({
      ...v,
      _id: v.id,
      storeName: v.store_name
    });

    const order = o => ({
      ...o,
      _id: o.id,
      orderNumber: o.confirmed_order_number || o.quotation_number || o.order_number,
      quotationNumber: o.quotation_number,
      estimatedPrice: o.estimated_price
    });

    const vendorOrder = o => ({_id:o.id,orderNumber:o.confirmed_order_number,status:o.status,configuration:Object.fromEntries(['process','material','color','finish','width','depth','height','quantity','purpose'].map(k=>[k,o.configuration?.[k]||''])),production_brief:o.production_brief||''});
    const auth = async () => {
      if (!token) fail(401, 'Sign in required');

      const u = await call('/auth/v1/user', {
        token,
        publicKey: true
      });

      if (u.app_metadata?.role === 'admin') {
        return {
          user: {
            role: 'admin',
            email: u.email
          }
        };
      }

      const [v] = await db(
        'vendors?auth_user_id=eq.' + encodeURIComponent(u.id)
      );

      if (!v) fail(403, 'Partner access required');

      return {
        user: {
          role: 'vendor',
          email: u.email
        },
        vendor: shape(v)
      };
    };

    const admin = async () => {
      const a = await auth();

      if (a.user.role !== 'admin') {
        fail(403, 'Admin access required');
      }
    };

    const partner = async () => {
      const a = await auth();

      if (!a.vendor) {
        fail(403, 'Partner access required');
      }

      return a.vendor;
    };

    const text = (v, n = 500) =>
      String(v ?? '').trim().slice(0, n);

    const required = (v, n) => {
      const s = text(v, n);
      if (!s) fail(400, 'Required field missing');
      return s;
    };

    const id = s => {
      if (!/^[0-9a-f-]{36}$/i.test(s)) {
        fail(400, 'Invalid identifier');
      }
      return s;
    };

    const notify = async (to, subject, message) => {
      if (typeof to !== 'string' || !/^[^\s,@;<>]+@[^\s,@;<>]+\.[^\s,@;<>]+$/.test(to)) return;
      try { await sendEmail({ to, subject, text: message }); }
      catch (err) { console.warn('Business email failed', { code: err.code }); }
    };
    const alertAdmin = (subject, message) => notify(process.env.ADMIN_EMAIL, subject, message);
    let out;
    const recoveryOrigin = process.env.PASSWORD_RECOVERY_ORIGIN === 'http://localhost:8888' && process.env.NETLIFY_DEV === 'true' ? 'http://localhost:8888' : 'https://zvertex3d.com';
    if (p === '/auth/recover' && m === 'POST') {
      const email = required(b.email,254).toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail(400,'Enter a valid email');
      await call('/auth/v1/recover?redirect_to=' + encodeURIComponent(recoveryOrigin + '/reset-password'), {method:'POST', publicKey:true, body:{email}});
      out = {ok:true};
    }
    else if (p === '/auth/reset-password' && m === 'POST') {
      const recoveryToken = e.headers['x-recovery-token'];
      if (!recoveryToken) fail(401,'Recovery session required');
      if (typeof b.password !== 'string' || b.password.length < 12) fail(400,'Use at least 12 characters');
      await call('/auth/v1/user',{method:'PUT',publicKey:true,token:recoveryToken,body:{password:b.password}});
      out = {ok:true};
    }


    // AUTHENTICATION

    else if (p === '/auth/login' && m === 'POST') {
      const a = await call(
        '/auth/v1/token?grant_type=password',
        {
          method: 'POST',
          publicKey: true,
          body: {
            email: b.email,
            password: b.password
          }
        }
      );

      const u = a.user;

      let role =
        u.app_metadata?.role === 'admin' ? 'admin' : null;

      if (
        !role &&
        (await db('vendors?select=id&auth_user_id=eq.' + u.id))
          .length
      ) {
        role = 'vendor';
      }

      if (!role) fail(403, 'Partner access required');

      out = {
        token: a.access_token,
        user: {
          role,
          email: u.email, name: role === 'admin' ? (u.user_metadata?.name || 'Administrator') : ((await db('vendors?select=name,store_name&auth_user_id=eq.'+encodeURIComponent(u.id)))[0]?.name || u.email)
        }
      };
    }

    // VENDOR REGISTRATION

    else if (p === '/auth/vendor/register' && m === 'POST') {
      const email = required(b.email, 254).toLowerCase();
      const name = required(b.name, 120);
      const store_name = required(b.storeName, 120);

      if (
        typeof b.password !== 'string' ||
        b.password.length < 8
      ) {
        fail(400, 'Password must contain at least 8 characters');
      }

      if ((await db('vendors?select=id&email=eq.' + encodeURIComponent(email))).length) fail(409,'Application already exists. Contact support.');
      const u = await call('/auth/v1/admin/users', {
        method: 'POST',
        body: {
          email,
          password: b.password,
          email_confirm: false
        }
      });

      try {
        await db('vendors', {
          method: 'POST',
          body: {
            auth_user_id: u.id,
            email,
            name,
            store_name,
            slug: randomUUID(),
            phone: required(b.phone, 50),
            city: text(b.city),
        business_address: required(b.business_address, 500),
            tagline: text(b.tagline),
            description: text(b.description, 5000)
          }
        });
      } catch (err) {
        await call('/auth/v1/admin/users/' + u.id, {
          method: 'DELETE'
        });

        throw err;
      }

      // Recovery email proves mailbox ownership and permits password setup.
      // Delivery is best effort; the applicant can request another from login.
      try { await call('/auth/v1/recover?redirect_to=' + encodeURIComponent(recoveryOrigin + '/reset-password'), {method:'POST',publicKey:true,body:{email}}); } catch { console.warn('Vendor recovery email not delivered'); }
      await Promise.all([
        notify(email, 'Zvertex3D vendor application received', 'Your application is pending review. Please complete account verification.'),
        alertAdmin('New vendor application', 'A new vendor application is awaiting review in the admin dashboard.')
      ]);
      out = { ok: true };
    }

    else if (p === '/auth/me' && m === 'GET') {
      out = await auth();
    }

    // MODEL RECONSTRUCTION STATUS

    else if (
      p === '/models/reconstruction-status' &&
      m === 'GET'
    ) {
      out = { enabled: false };
    }

    // WEBSITE VISITS

    else if (p === '/leads/visit' && m === 'POST') {
      out = { ok: true };
    }

    // Direct signed uploads bypass the function request size limit.
    else if (p === '/uploads/prepare' && m === 'POST') {
      const catalog = b.kind === 'catalog';
      const v = catalog ? await partner() : null;
      if (catalog && v.status !== 'approved') fail(403,'Approved vendor required');
      const ext = text(b.name,200).split('.').pop().toLowerCase();
      if (!(catalog ? /^(png|jpg|jpeg|webp)$/ : /^(png|jpg|jpeg|webp|pdf|stl|step|stp|iges|igs|dxf|dwg|obj|3mf|txt)$/).test(ext) || !Number.isInteger(b.size) || b.size<1 || b.size>7*1024*1024) fail(400,'Unsupported file or size');
      const path = (catalog ? 'catalog/'+v.id+'/' : 'guest/')+randomUUID()+'.'+ext;
      const signed = await call('/storage/v1/object/upload/sign/customer-uploads/'+path,{method:'POST',body:{}});
      if(typeof signed.url!=='string'||!signed.url.startsWith('/object/upload/sign/')) fail(502,'Upload signing failed');
      out = {path, uploadUrl: url+'/storage/v1'+signed.url};
    }
    else if (p === '/vendor/catalog-publish' && m === 'POST') {
      const v=await partner();
      if(v.status!=='approved') fail(403,'Approved vendor required');
      const path=String(b.path||'');
      if(!path.startsWith('catalog/'+v.id+'/') || !/^[a-f0-9-]{36}\.(png|jpe?g|webp)$/.test(path.split('/').pop()) || path.split('/').length!==3) fail(400,'Invalid upload');
      const r=await fetch(url+'/storage/v1/object/authenticated/customer-uploads/'+path,{headers:{apikey:key}});
      if(!r.ok) fail(400,'Upload missing');
      const bytes=Buffer.from(await r.arrayBuffer());
      if(!bytes.length||bytes.length>7*1024*1024) fail(400,'Image size invalid');
      const ext=bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex'))?'png':bytes[0]===255&&bytes[1]===216&&bytes[2]===255?'jpeg':bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP'?'webp':null;
      if(!ext) fail(400,'Invalid image');
      const dest=v.id+'/'+randomUUID()+'.'+ext;
      await call('/storage/v1/object/vendor-catalog-images/'+dest,{method:'POST',body:bytes,raw:true,contentType:'image/'+ext});
      await call('/storage/v1/object/customer-uploads/'+path,{method:'DELETE'}).catch(()=>{});
      out={url:url+'/storage/v1/object/public/vendor-catalog-images/'+dest};
    }

    // GUEST QUOTATION

    else if (p === '/leads/quote' && m === 'POST') {
      const f = b.form || {};

      const customer = {
        name: required(f.name, 120),
        email: required(f.email, 254),
        phone: required(f.phone, 50),
        city: required(f.city, 120),
        address: text(f.address, 1000)
      };

      const configuration = Object.fromEntries(
        [
          'process',
          'material',
          'color',
          'finish',
          'width',
          'depth',
          'height',
          'quantity',
          'purpose',
          'message'
        ].map(k => [k, text(f[k], 5000)])
      );

      if (!configuration.message) {
        fail(400, 'Description required');
      }

      let path = null;

      if (b.upload) {
        path=String(b.upload.path||'');
        if(!/^guest\/[a-f0-9-]{36}\.(png|jpg|jpeg|webp|pdf|stl|step|stp|iges|igs|dxf|dwg|obj|3mf|txt)$/.test(path)) fail(400,'Invalid attachment');
        const r=await fetch(url+'/storage/v1/object/authenticated/customer-uploads/'+path,{headers:{apikey:key}});
        if(!r.ok) fail(400,'Attachment missing');
        const bytes=await r.arrayBuffer();
        if(!bytes.byteLength||bytes.byteLength>7*1024*1024) fail(400,'Attachment size invalid');
        configuration.file_path=path;
        configuration.file_name=text(b.upload.name,200);
      } else if (b.file) {
        const bytes = Buffer.from(
          b.file.data || '',
          'base64'
        );

        if (
          !bytes.length ||
          bytes.length > 3 * 1024 * 1024
        ) {
          fail(400, 'File must be under 3 MB');
        }

        const ext = text(b.file.name)
          .split('.')
          .pop()
          .toLowerCase();

        if (
          !/^(png|jpg|jpeg|webp|pdf|stl|step|stp|iges|igs|dxf|dwg|obj|3mf|txt)$/.test(ext)
        ) {
          fail(400, 'Unsupported file');
        }

        path = randomUUID() + '.' + ext;

        await call(
          '/storage/v1/object/customer-uploads/' + path,
          {
            method: 'POST',
            body: bytes,
            raw: true
          }
        );

        configuration.file_path = path;
        configuration.file_name = text(b.file.name, 200);
      }

      if(f.preferred_vendor_id){const [preferred]=await db('vendors?id=eq.'+id(f.preferred_vendor_id)+'&status=eq.approved');if(!preferred?.business_address)fail(400,'Choose an eligible partner');configuration.preferred_vendor_id=preferred.id;}
      const number = 'ZV-' + randomUUID();

      const [saved] = await db('orders', {
        method: 'POST',
        body: {
          order_number: number,
          customer,
          configuration,
          status: 'requested'
        }
      });

      const reference = saved.quotation_number || saved.order_number;
      await Promise.all([
        notify(customer.email, 'Quotation received | ' + reference,
          `Dear ${customer.name},\n\nThank you for choosing Zvertex3D. We have received your manufacturing request.\n\nQuotation number: ${reference}\nStatus: Under review\nService: ${configuration.process || 'Manufacturing'}\nQuantity: ${configuration.quantity || 'To be confirmed'}\n\nOur team will review your requirements and contact you with pricing and an estimated delivery timeline.`),
        alertAdmin('New quotation | ' + reference,
          `A new quotation is awaiting review.\n\nQuotation number: ${reference}\nCustomer: ${customer.name}\nEmail: ${customer.email}\nPhone: ${customer.phone}\nCity: ${customer.city}\nService: ${configuration.process}\nMaterial: ${configuration.material}\nQuantity: ${configuration.quantity}\nRequirement: ${configuration.message}\n\nOpen the admin dashboard to review.`)
      ]);
      out = { orderNumber: reference, quotationNumber: reference };
    }

    // PUBLIC VENDOR MARKETPLACE

    else if (p === '/vendors' && m === 'GET') {
      out = (
        await db(
          'vendors?status=eq.approved&business_address=not.is.null&business_address=neq.&select=id,store_name,name,city,slug,tagline,description,status,featured,rating,products,business_address'
        )
      ).map(shape);
    }

    // INDIVIDUAL VENDOR STORE

    else if (
      p.startsWith('/vendors/store/') &&
      m === 'GET'
    ) {
      const [v] = await db(
        'vendors?status=eq.approved&business_address=not.is.null&business_address=neq.&slug=eq.' +
          encodeURIComponent(p.split('/').pop()) +
          '&select=id,store_name,name,city,slug,tagline,description,status,featured,rating,products,business_address'
      );

      if (!v) fail(404, 'Store not found');

      out = shape(v);
    }

    // ADMIN VENDOR MANAGEMENT

    else if (p === '/admin/vendors' && m === 'GET') {
      await admin();

      out = (
        await db('vendors?order=created_at.desc')
      ).map(shape);
    }

    else if (
      /^\/admin\/vendors\/[^/]+\/(status|featured)$/.test(p) &&
      m === 'PATCH'
    ) {
      await admin();

      const [, , , v, action] = p.split('/');

      if (
        action === 'status' &&
        !['pending', 'approved', 'suspended'].includes(b.status)
      ) {
        fail(400, 'Invalid status');
      }

      if (action === 'status' && b.status === 'approved') {
        const [candidate] = await db('vendors?id=eq.' + id(v));
        if (!candidate?.business_address?.trim()) fail(409,'Business address required');
        if (!candidate?.auth_user_id) fail(409,'Vendor account is not linked');
        const account = await call('/auth/v1/admin/users/' + candidate.auth_user_id);
        if (!account.email_confirmed_at) fail(409,'Verify vendor email before approval');
      }
      out = (
        await db('vendors?id=eq.' + id(v), {
          method: 'PATCH',
          body:
            action === 'status'
              ? { status: b.status }
              : { featured: b.featured === true }
        })
      ).map(shape)[0];
      if (action === 'status' && out) await notify(out.email, 'Zvertex3D vendor status update', 'Your application status is now: ' + out.status + (out.status === 'approved' ? '\nSet or reset your password at ' + recoveryOrigin + '/reset-password, then sign in as a partner.' : ''));
    }

    else if (p === '/vendor/catalog-image' && m === 'POST') {
      const v = await partner();
      if (v.status !== 'approved') fail(403, 'Approved vendor required');
      const bytes = Buffer.from(String(b.data || ''), 'base64');
      if (!bytes.length || bytes.length > 2 * 1024 * 1024) fail(400, 'Image must be under 2 MB');
      const png = bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex'));
      const jpg = bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
      const webp = bytes.toString('ascii',0,4) === 'RIFF' && bytes.toString('ascii',8,12) === 'WEBP';
      const ext = png ? 'png' : jpg ? 'jpeg' : webp ? 'webp' : null;
      if (!ext) fail(400, 'Use PNG, JPEG or WebP');
      const path = v.id + '/' + randomUUID() + '.' + ext;
      await call('/storage/v1/object/vendor-catalog-images/' + path, {method:'POST',body:bytes,raw:true,contentType:'image/'+ext});
      out = {url: url + '/storage/v1/object/public/vendor-catalog-images/' + path};
    }

    // VENDOR PROFILE UPDATE

    else if (
      /^\/vendors\/[^/]+$/.test(p) &&
      m === 'PATCH'
    ) {
      const v = await partner();

      if (v.id !== p.split('/').pop()) {
        fail(403, 'Access denied');
      }

      const patch = {
        store_name: required(b.storeName, 120),
        tagline: text(b.tagline),
        city: text(b.city),
        business_address: required(b.business_address, 500),
        phone: text(b.phone),
        description: text(b.description, 5000),
        products: Array.isArray(b.products)
          ? b.products.slice(0, 100)
          : []
      };

      out = shape(
        (
          await db('vendors?id=eq.' + v.id, {
            method: 'PATCH',
            body: patch
          })
        )[0]
      );
    }

    // VENDOR ORDERS

    else if (p === '/orders/vendor' && m === 'GET') {
      const v = await partner();

      out =
        v.status === 'approved'
          ? (
              await db(
                'orders?vendor_id=eq.' +
                  v.id +
                  '&confirmed_order_number=not.is.null&select=id,order_number,quotation_number,confirmed_order_number,status,configuration,production_brief'
              )
            ).map(vendorOrder)
          : [];
    }

    // VENDOR ORDER STATUS

    else if (
      /^\/orders\/vendor\/[^/]+\/status$/.test(p) &&
      m === 'PATCH'
    ) {
      const v = await partner();

      if (v.status !== 'approved') {
        fail(403, 'Approval required');
      }

      const prev = {
        in_production: 'accepted',
        shipped: 'in_production'
      }[b.status];

      if (!prev) fail(400, 'Invalid status');

      const rows = await db(
        'orders?id=eq.' +
          id(p.split('/')[3]) +
          '&vendor_id=eq.' +
          v.id +
          '&confirmed_order_number=not.is.null&status=eq.' +
          prev,
        {
          method: 'PATCH',
          body: {
            status: b.status
          }
        }
      );

      if (!rows.length) {
        fail(409, 'Order state changed');
      }

      out = vendorOrder(rows[0]);
      await Promise.all([
        notify(rows[0].customer?.email, 'Zvertex3D order update', 'Order ' + out.orderNumber + ' status: ' + out.status),
        alertAdmin('Zvertex3D order update', 'Order ' + out.orderNumber + ' status: ' + out.status)
      ]);
    }

    else if (/^\/orders\/vendor\/[^/]+\/issue$/.test(p)&&m==='PATCH'){const v=await partner();if(v.status!=='approved')fail(403,'Approval required');const [o]=await db('orders?id=eq.'+id(p.split('/')[3])+'&vendor_id=eq.'+v.id);if(!o||['cancelled','completed'].includes(o.status))fail(404,'Active order not found');await alertAdmin('Production issue','Vendor '+v.store_name+' reported an issue for '+o.confirmed_order_number);out={ok:true};}
    // SUPER ADMIN ORDERS

    else if (p === '/admin/orders' && m === 'GET') {
      await admin();

      out = (
        await db('orders?order=created_at.desc&limit=200')
      ).map(order);
    }

    // Commercial actions: authenticated admin, optimistic concurrency.
    else if (/^\/admin\/orders\/[^/]+\/commercial$/.test(p) && m === 'PATCH') {
      await admin();
      const oid = id(p.split('/')[3]);
      const [current] = await db('orders?id=eq.' + oid);
      if (!current || current.status !== 'requested' || current.confirmed_order_number) fail(409, 'Quotation is no longer editable');
      const now = new Date().toISOString();
      let patch, subject, message;
      const ref = current.quotation_number;
      if (b.action === 'price') {
        const amount = Number(b.amount);
        if (!Number.isFinite(amount) || amount <= 0 || amount > 1e10 || Math.abs(amount*100-Math.round(amount*100)) > 0.0001) fail(400,'Enter a valid INR price');
        if (current.advance_verified_at) fail(409,'Payment already verified');
        patch = {estimated_price:amount, customer_approved_at:null};
        subject = 'Your quotation | ' + ref;
        message = `Dear ${current.customer?.name},\nQuotation total: INR ${amount.toFixed(2)}.\nRequired advance: INR ${(Math.ceil(amount*50)/100).toFixed(2)}.\nReply to this email to approve the price and request verified payment instructions.`;
      } else if (b.action === 'approve') {
        if (!(current.estimated_price > 0) || b.attested !== true) fail(400,'Record actual customer approval first');
        patch = {customer_approved_at:now};
      } else if (b.action === 'payment') {
        const amount = Number(b.amount);
        if (!current.customer_approved_at || b.attested !== true || !Number.isFinite(amount) || amount < current.estimated_price/2 || amount > current.estimated_price || Math.abs(amount*100-Math.round(amount*100)) > 0.0001 || !text(b.reference,200)) fail(400,'Verify actual payment and enter a valid reference and amount');
        patch = {advance_paid_amount:amount, advance_verified_at:now, advance_payment_reference:text(b.reference,200)};
      } else fail(400,'Unknown action');
      const filter = 'orders?id=eq.'+oid+'&status=eq.requested&confirmed_order_number=is.null&estimated_price=eq.'+current.estimated_price+'&customer_approved_at='+(current.customer_approved_at?'eq.'+encodeURIComponent(current.customer_approved_at):'is.null')+'&advance_verified_at=is.null';
      const [saved] = await db(filter,{method:'PATCH',body:patch});
      if (!saved) fail(409,'Quotation changed; refresh');
      out = order(saved);
      if (saved.confirmed_order_number) {subject='Order confirmed | '+saved.confirmed_order_number;message=`Dear ${saved.customer?.name},\nYour order is confirmed. Order number: ${saved.confirmed_order_number}.\nAdvance received: INR ${saved.advance_paid_amount}.`;}
      if(subject) await notify(saved.customer?.email,subject,message);
    }
    else if (/^\/admin\/orders\/[^/]+$/.test(p) && m === 'PATCH') {
      await admin();
      const oid=id(p.split('/').pop());
      const [current]=await db('orders?id=eq.'+oid);
      if(!current||['completed','cancelled'].includes(current.status))fail(409,'Order closed');
      const filter='orders?id=eq.'+oid+'&status=eq.'+current.status+'&vendor_id='+(current.vendor_id?'eq.'+current.vendor_id:'is.null');
      let patch, assignedVendor;
      if(b.action==='cancel')patch={status:'cancelled'};
      else if(b.action==='complete'&&current.status==='shipped')patch={status:'completed'};
      else {const vendor=id(b.vendor_id);[assignedVendor]=await db('vendors?id=eq.'+vendor+'&status=eq.approved');if(!assignedVendor?.business_address||!current.confirmed_order_number)fail(400,'Confirmed order and located approved vendor required');patch={vendor_id:vendor,status:'accepted',production_brief:required(b.production_brief,5000),assignment_history:[...(current.assignment_history||[]),{from:current.vendor_id,to:vendor,at:new Date().toISOString()}]};}
      const [saved]=await db(filter,{method:'PATCH',body:patch});if(!saved)fail(409,'Order changed');out=order(saved);
      if(assignedVendor)await notify(assignedVendor.email,'New Zvertex3D order assignment','Order '+out.orderNumber+' has been assigned. Sign in to your dashboard.');
      else await notify(saved.customer?.email,'Zvertex3D order update','Order '+out.orderNumber+' status: '+out.status);
    }

    else {
      fail(404, 'Endpoint unavailable');
    }

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store'
      },
      body: JSON.stringify(out)
    };

  } catch (err) {

    // SAFE BACKEND DIAGNOSTIC LOGGING

    console.error('API failure', {
      name: err.name,
      status: err.status || 500,
      causeCode: err.cause?.code,
      configuration: {
        urlPresent: !!process.env.SUPABASE_URL,
        secretPresent: !!process.env.SUPABASE_SECRET_KEY,
        publishablePresent:
          !!process.env.SUPABASE_PUBLISHABLE_KEY
      }
    });

    return {
      statusCode: err.status || 500,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store'
      },
      body: JSON.stringify({
        message: err.status
          ? err.message
          : 'Server operation failed'
      })
    };
  }
};

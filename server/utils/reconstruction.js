const MAX_STL_BYTES=8*1024*1024;
function validateBinaryStl(buffer){if(!Buffer.isBuffer(buffer)||buffer.length<134||buffer.length>MAX_STL_BYTES)return false;const n=buffer.readUInt32LE(80);if(n===0||84+n*50!==buffer.length)return false;for(let offset=84;offset<buffer.length;offset+=50){for(let i=0;i<12;i++)if(!Number.isFinite(buffer.readFloatLE(offset+i*4)))return false;}return true;}
module.exports={validateBinaryStl,MAX_STL_BYTES};

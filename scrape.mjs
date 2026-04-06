import https from 'https';

const url = 'https://wzdemo.blazekebabs.com/franchise';

https.get(url, (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    // Extract linked stylesheets
    const regex = /<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g;
    let match;
    const stylesheets = [];
    while ((match = regex.exec(data)) !== null) {
      stylesheets.push(match[1]);
    }
    
    console.log('Found stylesheets:', stylesheets);
    
    // Check embedded styles or fonts
    const styleRegex = /<style[^>]*>([\s\S]*?)<\/style>/g;
    let styleMatch;
    while ((styleMatch = styleRegex.exec(data)) !== null) {
      // console.log('Found inline style string length:', styleMatch[1].length);
    }
  });

}).on('error', (err) => {
  console.log('Error: ' + err.message);
});

import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  const { token, filename } = req.query;
  const userAgent = (req.headers['user-agent'] || '').toLowerCase();

  // 自訂您的網址密碼（可修改 cFm8YOZsD）
  if (token !== '1Not6h') {
    return res.status(403).send('no stealing bradar');
  }

  // 阻擋一般瀏覽器直接打開
  const isBrowser = userAgent.includes('mozilla') || 
                    userAgent.includes('chrome') || 
                    userAgent.includes('safari') || 
                    userAgent.includes('edge');

  if (isBrowser && !userAgent.includes('roblox')) {
    return res.status(403).send('no stealing bradar');
  }

  // 從根目錄讀取您的 .rbxmx 檔案
  const filePath = path.join(process.cwd(), filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).send('File not found');
  }

  const fileBuffer = fs.readFileSync(filePath);
  res.setHeader('Content-Type', 'application/octet-stream');
  return res.status(200).send(fileBuffer);
}

const imageInput = document.getElementById('imageInput');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const colorResult = document.getElementById('colorResult');
const resultText = document.getElementById('resultText');
const analyzeBtn = document.getElementById('analyzeBtn');
const riskLevel = document.getElementById('riskLevel');

let imageLoaded = false;

imageInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const img = new Image();
  img.onload = function() {
    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0);
    imageLoaded = true;
  };
  img.src = URL.createObjectURL(file);
});

analyzeBtn.addEventListener('click', () => {
  if (!imageLoaded) {
    alert("กรุณาอัปโหลดภาพก่อน");
    return;
  }

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  let r = 0, g = 0, b = 0;
  const totalPixels = imageData.data.length / 4;

  for (let i = 0; i < imageData.data.length; i += 4) {
    r += imageData.data[i];
    g += imageData.data[i + 1];
    b += imageData.data[i + 2];
  }

  r = Math.floor(r / totalPixels);
  g = Math.floor(g / totalPixels);
  b = Math.floor(b / totalPixels);

  const color = `rgb(${r}, ${g}, ${b})`;
  colorResult.textContent = `🎨 สีเฉลี่ย: ${color}`;
  colorResult.style.backgroundColor = color;

  // วิเคราะห์สีอย่างง่าย
  let message = "";
  let risk = 10;

  if (r > 150 && g < 100) {
    message = "🔴 พบการเปลี่ยนสีโทนแดง – เสี่ยงสูงต่อเชื้อรา!";
    risk = 90;
  } else if (r > 150 && g > 120) {
    message = "🟠 สีออกส้ม – เริ่มมีเชื้อรา ควรแยกเก็บ!";
    risk = 50;
  } else {
    message = "🟢 สีปกติ – ปลอดภัย";
    risk = 10;
  }

  resultText.textContent = message;
  riskLevel.style.left = `${risk}%`;
});

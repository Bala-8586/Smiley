# Ex07 Smiley Drawing using HTML5 Canvas
## Date:
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
```
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Smiley Face</title>

  <!-- Internal CSS -->
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    body {
      background-color: #f1f5f9;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
    }

    .container {
      background: #ffffff;
      padding: 24px;
      border-radius: 12px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
      text-align: center;
    }

    h2 {
      color: #0f172a;
      margin-bottom: 16px;
    }

    canvas {
      border: 2px solid #cbd5e1;
      border-radius: 8px;
      background-color: #ffffff;
      display: block;
    }
  </style>
</head>
<body>
  <div class="container">
    <h2>Smiley Face</h2>
    <canvas id="smileyCanvas" width="400" height="400"></canvas>
  </div>

  <!-- Internal JavaScript -->
  <script>
    const canvas = document.getElementById('smileyCanvas');
    const ctx = canvas.getContext('2d');

    // 1. Face Circle (Yellow)
    ctx.beginPath();
    ctx.arc(200, 200, 140, 0, Math.PI * 2, true);
    ctx.fillStyle = '#facc15';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#1e293b';
    ctx.stroke();

    // 2. Left Eye
    ctx.beginPath();
    ctx.arc(150, 155, 16, 0, Math.PI * 2, true);
    ctx.fillStyle = '#1e293b';
    ctx.fill();

    // 3. Right Eye
    ctx.beginPath();
    ctx.arc(250, 155, 16, 0, Math.PI * 2, true);
    ctx.fillStyle = '#1e293b';
    ctx.fill();

    // 4. Smiling Mouth (Semi-circle arc)
    ctx.beginPath();
    ctx.arc(200, 215, 80, 0.15 * Math.PI, 0.85 * Math.PI, false);
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#1e293b';
    ctx.stroke();
  </script>
</body>
</html>

```

## OUTPUT

<img width="1526" height="766" alt="Screenshot 2026-12-08 103301" src="https://github.com/user-attachments/assets/e2865eee-bf29-4e59-93cc-adaa5c4d4ab0" />


## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.

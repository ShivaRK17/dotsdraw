# Image Dots Renderer (Canvas)

A small JavaScript project that converts an uploaded image into a **dot-based rendering** using the HTML5 Canvas API.

The program reads pixel data from an image and draws circles whose **radius depends on the brightness of each pixel**, creating a halftone / dot-art effect.

---

## Preview

The image is:

1. Loaded from the user's device
2. Rescaled to a small resolution (100px width)
3. Pixel data is extracted
4. Circles are drawn on the main canvas

Darker pixels → **larger circles**
Brighter pixels → **smaller circles**

This creates a **dot shading effect similar to halftone printing**.

---

## Features

* Upload an image from your computer
* Automatic image scaling
* Pixel brightness detection
* Circle radius based on brightness
* Canvas-based rendering
* Lightweight and runs entirely in the browser
* No external libraries required

---

## How It Works

1. The user uploads an image using an `<input type="file">`.
2. The image is read using **FileReader**.
3. The image is drawn onto a small hidden canvas.
4. `getImageData()` extracts pixel values (RGBA).
5. Brightness is calculated:

```
brightness = (R + G + B) / 3
```

6. Circle radius is mapped inversely to brightness:

```
radius = ((256 - brightness) / 256) * maxRadius
```

7. Circles are drawn on the main canvas to recreate the image using dots.

---

## Project Structure

```
project-folder
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## Usage

1. Clone the repository

```
git clone https://github.com/yourusername/image-dots-renderer.git
```

2. Open the project folder.

3. Run the project by opening:

```
index.html
```

in your browser.

4. Upload an image to see the **dot rendering effect**.

---

## Technologies Used

* HTML5
* CSS
* JavaScript
* HTML5 Canvas API
* FileReader API

---

## Example Algorithm

```
for each pixel:
    read R, G, B values
    compute brightness
    convert brightness to circle radius
    draw circle at corresponding position
```

---

## Limitations

* Large images are downscaled to **100px width**
* Rendering many circles may slow down on low-end devices
* Only supports local image upload

---

## Future Improvements

Possible improvements for the project:

* Colored dots instead of monochrome
* Adjustable resolution
* Adjustable dot size
* Export rendered image
* Animation drawing effect
* UI controls for brightness and scale

---

## License

This project is open-source and free to use.

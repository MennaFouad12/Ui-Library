class Camera {
  takePhoto() {
    console.log("Taking a photo...");
  }
}

class PortraitCamera extends Camera {
  takePhoto() {
    console.log("Taking a portrait photo with blur effect 📸");
  }
}

class NightCamera extends Camera {
  takePhoto() {
    console.log("Taking a night photo with low-light optimization 🌙");
  }
}

const modes = [new Camera(), new PortraitCamera(), new NightCamera()];

for (let mode of modes) {
  mode.takePhoto();
}


import multer from "multer";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/temp")  // save files inside ./public/temp folder
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname) // keep the original file name
  }
})

export const upload = multer({ storage })

import { FileWithPath } from "react-dropzone";
import { z } from "zod";

const MAX_FILE_SIZE = 10 * 1024 * 1024; 
const ACCEPTED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/gif"];

export const mediaSchema = z.record(
  z.string(),
  z
    .custom<FileWithPath>()
    .refine((file) => !file || (!!file && file.size <= 500 * 1024 * 1024), {
      message: "The profile picture must be a maximum of 30MB.",
    })
    .refine((file) => !file || (!!file && file.type?.startsWith("image")), {
      message: "Only images are allowed to be sent.",
    }),
);

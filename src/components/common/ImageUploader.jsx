import { useState } from "react";
import { UserRound } from "lucide-react";

const ImageUploader = ({
  onFileSelect,
  initialPreview = null,
  label = "Profile Image",
  helperText = "Supported: JPG, JPEG, PNG, GIF (Max: 5MB)",
  size = 64, // image preview size
}) => {
  const [preview, setPreview] = useState(initialPreview);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Optional: Validate file size & type
      const validTypes = ["image/jpeg", "image/png", "image/gif", "image/jpg"];
      if (!validTypes.includes(file.type)) {
        alert("Only JPG, JPEG, PNG, or GIF files are allowed.");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert("File size exceeds 5MB limit.");
        return;
      }

      setPreview(URL.createObjectURL(file));
      onFileSelect(file);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      {label && <h1 className="font-medium text-brand-text-muted">{label}</h1>}

      <div className="flex gap-4 items-center">
        <div
          className={`w-${size / 4} h-${
            size / 4
          } flex items-center justify-center rounded-full bg-brand-hyperlink-bg overflow-hidden`}
          style={{ width: size, height: size }}
        >
          {preview ? (
            <img
              src={preview}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <UserRound className="w-10 h-10 text-brand-hyperlink" />
          )}
        </div>

        <div className="flex flex-col gap-2">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="text-sm text-brand-text-muted file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-brand-hyperlink file:text-white hover:file:bg-brand-hyperlink/90"
          />
          {helperText && (
            <p className="text-xs text-brand-text-muted">{helperText}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageUploader;

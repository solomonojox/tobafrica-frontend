import { useRef, useEffect } from "react";
import SignaturePad from "signature_pad";

const SignatureComponent = () => {
  const canvasRef = useRef(null);
  const signaturePadRef = useRef(null);

  useEffect(() => {
    if (canvasRef.current) {
      signaturePadRef.current = new SignaturePad(canvasRef.current, {
        backgroundColor: "white",
        penColor: "black",
      });
    }
  }, []);

  const clearSignature = () => {
    signaturePadRef.current.clear();
  };

  const saveSignature = () => {
    if (signaturePadRef.current) {
      const dataURL = signaturePadRef.current.toDataURL(); // Saves as base64 image
      console.log(dataURL); // You can send this to a server or store it
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <canvas
        ref={canvasRef}
        width={400}
        height={200}
        className="border border-gray-400"
      ></canvas>
      <div className="flex gap-2">
        <button
          onClick={clearSignature}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Clear
        </button>
        <button
          onClick={saveSignature}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default SignatureComponent;

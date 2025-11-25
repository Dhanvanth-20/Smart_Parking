import { useState } from "react";
import QRCode from "qrcode";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";

interface QRGeneratorProps {
  slotNumber: number;
}

const QRGenerator = ({ slotNumber }: QRGeneratorProps) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const generateQR = async () => {
    setLoading(true);
    try {
      // Generate QR code with slot URL
      const url = `${window.location.origin}/slot/${slotNumber}`;
      const dataUrl = await QRCode.toDataURL(url, {
        width: 256,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });
      setQrDataUrl(dataUrl);
    } catch (error) {
      console.error("Error generating QR code:", error);
    } finally {
      setLoading(false);
    }
  };

  const downloadQR = () => {
    if (!qrDataUrl) return;

    const link = document.createElement('a');
    link.download = `parking-slot-${slotNumber}-qr.png`;
    link.href = qrDataUrl;
    link.click();
  };

  return (
    <Card className="p-6 text-center">
      <h3 className="text-lg font-semibold mb-4">QR Code for Slot {slotNumber}</h3>

      {!qrDataUrl ? (
        <Button onClick={generateQR} disabled={loading} className="mb-4">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            "Generate QR Code"
          )}
        </Button>
      ) : (
        <div className="space-y-4">
          <img
            src={qrDataUrl}
            alt={`QR Code for Slot ${slotNumber}`}
            className="mx-auto border rounded-lg shadow-lg"
          />
          <Button onClick={downloadQR} variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Download QR Code
          </Button>
        </div>
      )}

      <p className="text-sm text-muted-foreground mt-4">
        Scan this QR code to access parking slot {slotNumber}
      </p>
    </Card>
  );
};

export default QRGenerator;

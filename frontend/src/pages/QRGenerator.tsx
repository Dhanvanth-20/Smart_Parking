import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, Loader2 } from "lucide-react";
import QRGenerator from "@/components/QRGenerator";

const QRGeneratorPage = () => {
  const navigate = useNavigate();
  const [downloadingAll, setDownloadingAll] = useState(false);

  const downloadAllQRs = async () => {
    setDownloadingAll(true);
    try {
      // Create a canvas to combine all QR codes
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Set canvas size for 4x5 grid (20 slots)
      const qrSize = 200;
      const margin = 20;
      const cols = 4;
      const rows = 5;

      canvas.width = cols * (qrSize + margin) + margin;
      canvas.height = rows * (qrSize + margin) + margin;

      // Fill background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Generate and draw each QR code
      for (let slot = 1; slot <= 20; slot++) {
        const row = Math.floor((slot - 1) / cols);
        const col = (slot - 1) % cols;

        const x = col * (qrSize + margin) + margin;
        const y = row * (qrSize + margin) + margin;

        // Generate QR code data URL
        const QRCode = (await import('qrcode')).default;
        const url = `${window.location.origin}/slot/${slot}`;
        const qrDataUrl = await QRCode.toDataURL(url, {
          width: qrSize,
          margin: 1,
          color: {
            dark: '#000000',
            light: '#FFFFFF'
          }
        });

        // Draw QR code
        const img = new Image();
        await new Promise((resolve) => {
          img.onload = resolve;
          img.src = qrDataUrl;
        });
        ctx.drawImage(img, x, y, qrSize, qrSize);

        // Add slot number label
        ctx.fillStyle = '#000000';
        ctx.font = '16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`Slot ${slot}`, x + qrSize / 2, y + qrSize + 18);
      }

      // Download the combined image
      const link = document.createElement('a');
      link.download = 'all-parking-qr-codes.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Error generating QR codes:', error);
    } finally {
      setDownloadingAll(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary py-8">
      <div className="container mx-auto px-4">
        <Button
          variant="outline"
          onClick={() => navigate('/')}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Parking Grid
        </Button>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8 mb-8 text-center">
            <h1 className="text-3xl font-bold mb-4">Parking Slot QR Code Generator</h1>
            <p className="text-muted-foreground mb-6">
              Generate and download QR codes for all 20 parking slots
            </p>
            <Button onClick={downloadAllQRs} disabled={downloadingAll} size="lg">
              {downloadingAll ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Generating All QR Codes...
                </>
              ) : (
                <>
                  <Download className="mr-2 h-5 w-5" />
                  Download All QR Codes (4x5 Grid)
                </>
              )}
            </Button>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 20 }, (_, i) => i + 1).map((slotNumber) => (
              <QRGenerator key={slotNumber} slotNumber={slotNumber} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRGeneratorPage;

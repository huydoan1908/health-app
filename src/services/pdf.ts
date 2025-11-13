import html2canvas from "html2canvas";
import jsPDF from "jspdf";

async function exportHealthReportToPDF(
  reportElement: HTMLElement,
  filename: string = "health-report.pdf"
): Promise<void> {
  try {
    const canvas = await html2canvas(reportElement, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: "#ffffff",
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const margin = 10;

    let imgWidth = pageWidth - margin * 2;
    let imgHeight = (canvas.height * imgWidth) / canvas.width;
    const pageHeight = pdf.internal.pageSize.getHeight();

    if (imgHeight > pageHeight - margin * 2) {
      const scaleFactor = (pageHeight - margin * 2) / imgHeight;
      imgWidth *= scaleFactor;
      imgHeight *= scaleFactor;
    }

    const xPosition = (pageWidth - imgWidth) / 2;
    const yPosition = margin;

    pdf.addImage(imgData, "PNG", xPosition, yPosition, imgWidth, imgHeight);

    pdf.save(filename);
  } catch (error) {
    console.error("Error exporting PDF:", error);
    throw new Error("Failed to export PDF. Please try again.");
  }
}

export { exportHealthReportToPDF };

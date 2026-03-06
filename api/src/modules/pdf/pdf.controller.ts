import { Controller, Post, Body, Res } from '@nestjs/common';
import { Response } from 'express';
import { Public } from '../../common/decorators/public.decorator';
import * as PDFDocument from 'pdfkit';

@Controller('pdf')
export class PdfController {
  @Public()
  @Post('quote')
  generateQuote(
    @Body()
    dto: {
      clientName: string;
      primaryColor?: string;
      bikeName: string;
      bikePriceTTC: number;
      services: Array<{ name: string; priceTTC: number }>;
      leaseDuration: number;
      monthlyHT: number;
      monthlyTTC: number;
      totalTTC: number;
      financingMethod: string;
      employeeCost: number;
      insuranceMonthly: number;
      savings?: number;
    },
    @Res() res: Response,
  ) {
    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="devis-${dto.bikeName.replace(/\s+/g, '-').toLowerCase()}.pdf"`,
    );

    doc.pipe(res);

    const primary = dto.primaryColor ?? '#2563EB';

    // Header
    doc
      .fontSize(22)
      .fillColor(primary)
      .text('Devis Leasing Vélo Électrique', { align: 'center' });

    doc.moveDown(0.5);
    doc.fontSize(14).fillColor('#374151').text(dto.clientName, { align: 'center' });
    doc.moveDown(1);

    // Divider
    doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor('#E5E7EB').stroke();
    doc.moveDown(1);

    // Bike info
    doc.fontSize(16).fillColor(primary).text('Vélo sélectionné');
    doc.moveDown(0.3);
    doc.fontSize(12).fillColor('#111827').text(dto.bikeName);
    doc.fontSize(12).fillColor('#6B7280').text(`Prix TTC : ${dto.bikePriceTTC.toFixed(2)} €`);
    doc.moveDown(1);

    // Services
    if (dto.services.length > 0) {
      doc.fontSize(16).fillColor(primary).text('Services inclus');
      doc.moveDown(0.3);
      for (const s of dto.services) {
        doc.fontSize(12).fillColor('#111827').text(`• ${s.name} : ${s.priceTTC.toFixed(2)} €`);
      }
      doc.moveDown(1);
    }

    // Leasing summary
    doc.fontSize(16).fillColor(primary).text('Récapitulatif du leasing');
    doc.moveDown(0.3);
    doc.fontSize(12).fillColor('#111827');
    doc.text(`Durée : ${dto.leaseDuration} mois`);
    doc.text(`Assurance mensuelle : ${dto.insuranceMonthly.toFixed(2)} €`);
    doc.text(`Loyer mensuel HT : ${dto.monthlyHT.toFixed(2)} €`);
    doc.text(`Loyer mensuel TTC : ${dto.monthlyTTC.toFixed(2)} €`);
    doc.text(`Total TTC sur la durée : ${dto.totalTTC.toFixed(2)} €`);
    doc.moveDown(1);

    // Financing method
    doc.fontSize(16).fillColor(primary).text('Méthode de financement');
    doc.moveDown(0.3);
    doc.fontSize(12).fillColor('#111827');
    doc.text(`Méthode : ${dto.financingMethod}`);
    doc.text(`Coût salarié estimé : ${dto.employeeCost.toFixed(2)} €/mois`);
    if (dto.savings !== undefined) {
      doc.text(`Économies estimées vs achat classique : ${dto.savings.toFixed(2)} €`);
    }
    doc.moveDown(2);

    // Footer
    doc.fontSize(9).fillColor('#9CA3AF').text(
      'Ce devis est indicatif et non contractuel. Contactez votre interlocuteur NaturaVélo pour plus d\'informations.',
      { align: 'center' },
    );

    doc.end();
  }
}

import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import * as fs from 'fs-extra';
import * as path from 'path';
import * as Handlebars from 'handlebars';
import * as puppeteer from 'puppeteer';
import * as he from 'he'; // Import thư viện decode HTML entity

@Injectable()
export class PdfService {
  async generatePdf(
    templateName: string,
    data: any,
    landscape?: boolean,
  ): Promise<string> {
    try {
      const templateDir = path.join(process.cwd(), 'src', 'templates');
      const templatePath = path.join(templateDir, `${templateName}.hbs`);
      let templateContent = fs.readFileSync(templatePath, 'utf8');
      if (!fs.existsSync(templatePath)) {
        throw new Error(`Template file not found: ${templatePath}`);
      }
      // Decode HTML entities trước khi compile Handlebars
      templateContent = he.decode(templateContent);

      // Compile template với Handlebars
      const compiledTemplate = Handlebars.compile(templateContent);
      const htmlContent = compiledTemplate(data);

      // Khởi tạo trình duyệt Puppeteer
      // const browser = await puppeteer.launch({
      //   headless: true, // Sử dụng headless mode tiêu chuẩn
      //   args: ['--no-sandbox', '--disable-setuid-sandbox'], // Tránh lỗi quyền
      //   executablePath: puppeteer.executablePath(), // Đảm bảo Puppeteer tìm đúng trình duyệt
      // });
      console.log('🚀 Khởi chạy Puppeteer...');
      // const browser = await puppeteer.launch({
      //   headless: false,
      //   executablePath:
      //     'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
      // });
      const browser = await puppeteer.launch({
        headless: true,
      });
      console.log('✅ Puppeteer đã khởi chạy');
      const page = await browser.newPage();

      // Định dạng PDF với lề chuẩn
      await page.setContent(htmlContent, { waitUntil: 'networkidle0' });

      const outputDir = path.join(process.cwd(), 'output');
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      const pdfPath = path.join(
        outputDir,
        `${templateName}.pdf`,
        // `../../src/output/${templateName}.pdf`,
      );

      await page.pdf({
        path: pdfPath,
        format: 'A4',
        printBackground: true,
        landscape: landscape ? true : false,
        margin: {
          top: '40px',
          right: '40px',
          bottom: '40px', // Giữ khoảng trống dưới
          left: '40px',
        },
      });

      await browser.close();
      return pdfPath;
    } catch (error) {
      console.error('Lỗi tạo PDF:', error); // Log toàn bộ lỗi ra console
      throw new HttpException(
        `Lỗi tạo PDF: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}

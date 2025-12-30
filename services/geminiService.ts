
import { GoogleGenAI } from "@google/genai";
import { MonthlyReportItem, TimeLog } from "../types";

export const generateProductivityReport = async (
  reportData: MonthlyReportItem[],
  logs: TimeLog[]
): Promise<string> => {
  // Lấy API Key từ biến môi trường của Vercel
  const apiKey = process.env.API_KEY;
  
  if (!apiKey || apiKey === "undefined") {
    return "⚠️ CHƯA CẤU HÌNH AI: Bạn cần vào Vercel Settings -> Environment Variables, thêm Key là API_KEY và Value là mã lấy từ aistudio.google.com";
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    Bạn là một chuyên gia nhân sự chuyên nghiệp. Hãy phân tích dữ liệu chấm công của nhân viên:
    ${JSON.stringify(reportData, null, 2)}
    
    Yêu cầu phản hồi bằng Tiếng Việt:
    1. Nhận xét ngắn gọn về tổng giờ làm việc (khen ngợi nếu năng suất cao).
    2. Chỉ ra ai là "Nhân viên tích cực" nhất dựa trên số giờ làm.
    3. Đưa ra 1 lời khuyên nhỏ để tối ưu chi phí hoặc tăng động lực làm việc.
    4. Trình bày thân thiện, chuyên nghiệp.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "AI đã đọc dữ liệu nhưng chưa đưa ra nhận xét.";
  } catch (error: any) {
    console.error("Gemini Error:", error);
    if (error.message?.includes("API key not valid")) {
      return "❌ LỖI: API Key bạn nhập không chính xác. Hãy lấy lại mã tại aistudio.google.com";
    }
    return "Dịch vụ AI đang bận, vui lòng thử lại sau vài giây.";
  }
};

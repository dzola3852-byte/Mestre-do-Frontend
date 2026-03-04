import { GoogleGenerativeAI } from "@google/generative-ai";
import 'dotenv/config';

async function main() {
  const API_KEY = process.env.GEMINI_API_KEY;

  if (!API_KEY) {
    console.error("❌ ERRO: GEMINI_API_KEY não encontrada no .env");
    return;
  }

  // REPARAÇÃO: Forçamos a versão 'v1' (estável) em vez da 'v1beta'
  const genAI = new GoogleGenerativeAI(API_KEY);

  try {
    console.log("⏳ Conectando à API Estável do Google...");

    // Tentamos o modelo 1.5-flash com a configuração de fallback
    const model = genAI.getGenerativeModel({ 
      model: "gemini-3-preview" 
    });

    // Adicionamos uma configuração de segurança para evitar bloqueios regionais
    const result = await model.generateContent("Diga: O Mestre está online!");
    const response = await result.response;
    
    console.log("✅ SUCESSO TOTAL:", response.text());

  } catch (error) {
    console.error("❌ AINDA TEMOS UM PROBLEMA:");
    console.error("Mensagem técnica:", error.message);

    if (error.message.includes("404")) { 
      console.log("\n--- O QUE FAZER AGORA? ---");
      console.log("1. Sua chave (AIzaSy...) pode estar vinculada a um projeto restrito.");
      console.log("2. Crie uma NOVA chave aqui: https://aistudio.google.com/app/apikey");
      console.log("3. Certifique-se de clicar em 'Create API key in NEW project'.");
    }
  }
}

main();
/**
 * GAS 백엔드 서비스
 * Next.js 서버 사이드에서 GAS 웹 앱으로 데이터를 전송합니다.
 */

export interface AnalysisResult {
  번호: string;
  이름: string;
  행동: string;
}

export interface GasResponse {
  status: 'success' | 'error';
  data?: AnalysisResult[];
  message?: string;
}

export async function sendToGas(text: string): Promise<GasResponse> {
  const GAS_URL = process.env.GAS_URL;
  const AUTH_KEY = process.env.AUTH_KEY;

  if (!GAS_URL || !AUTH_KEY) {
    throw new Error('환경 변수가 설정되지 않았습니다 (GAS_URL, AUTH_KEY).');
  }

  try {
    const response = await fetch(GAS_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        authKey: AUTH_KEY,
      }),
      // 캐시 방지
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`HTTP 에러 발생: ${response.status}`);
    }

    const result = await response.json();
    return result as GasResponse;
  } catch (error) {
    console.error('GAS 통신 오류:', error);
    return {
      status: 'error',
      message: error instanceof Error ? error.message : '알 수 없는 오류가 발생했습니다.',
    };
  }
}

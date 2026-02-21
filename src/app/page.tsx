'use client';

import { useState } from 'react';
import { sendToGas, GasResponse, AnalysisResult } from '@/services/gasService';

export default function Home() {
    const [text, setText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<GasResponse | null>(null);

    const handleSubmit = async () => {
        if (!text.trim()) return;

        setIsLoading(true);
        setResult(null);

        try {
            // 클라이언트 사이드에서 직접 호출 (실제 운영 시에는 서버 액션 권장)
            const res = await sendToGas(text);
            setResult(res);
            if (res.status === 'success') {
                setText('');
            }
        } catch (error) {
            setResult({
                status: 'error',
                message: '통신 중 오류가 발생했습니다.',
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="card">
                <h1>AI 학생 행동 기록 시스템</h1>
                <p className="subtitle">선생님의 관찰 내용을 입력하면 AI가 분석하여 기록합니다.</p>

                <div className="input-group">
                    <textarea
                        placeholder="예: 1번 김철수가 수업 시간에 친구를 도와줌. 2번 이영희는 정리를 잘함."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        disabled={isLoading}
                    />
                </div>

                <div className="button-container">
                    <button onClick={handleSubmit} disabled={isLoading || !text.trim()}>
                        {isLoading ? '분석 및 기록 중...' : '기록하기'}
                    </button>
                </div>

                {(isLoading || result) && (
                    <div className="status-area">
                        {isLoading && (
                            <div className="loader">
                                <div className="spinner"></div>
                            </div>
                        )}

                        {result?.status === 'success' && result.data && (
                            <>
                                <div className="message success">성공적으로 기록되었습니다!</div>
                                <table className="result-table">
                                    <thead>
                                        <tr>
                                            <th>번호</th>
                                            <th>이름</th>
                                            <th>분석된 행동</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {result.data.map((item, idx) => (
                                            <tr key={idx}>
                                                <td>{item.번호}</td>
                                                <td>{item.이름}</td>
                                                <td>{item.행동}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </>
                        )}

                        {result?.status === 'error' && (
                            <div className="message error">
                                오류: {result.message}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

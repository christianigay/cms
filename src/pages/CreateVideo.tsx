import { useOutletContext } from "react-router-dom";
import { Link } from 'react-router-dom';
import { ChevronRight, UploadCloud, ChevronDown } from 'lucide-react';

const Videos = () => {
    const { showToast } = useOutletContext<any>();

    return (
        <main className="flex-1 p-8 overflow-auto">
            <header className="flex justify-between items-center mb-4">
                <div className="flex items-center text-sm text-brand-text font-medium">
                    <span>수강생 관리</span>
                    <ChevronRight size={16} className="mx-1 text-gray-400" />
                    <span className="font-bold">자료 관리</span>
                </div>
                <div className="text-sm font-medium text-brand-text">
                    <span>강사이름 : 홍길동</span>
                </div>
            </header>
            <hr className="border-gray-200 mb-6" />

            <div className="mb-6">
                <h1 className="text-3xl font-bold text-brand-text">강의 자료 등록</h1>
            </div>

            <div className="rounded-lg mx-auto">
                <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                    <div>
                        <label htmlFor="materialName" className="block text-base font-bold text-brand-text mb-2">자료명</label>
                        <input
                            type="text"
                            id="materialName"
                            placeholder="자료명을 입력해주세요."
                            className="w-full bg-brand-light-gray rounded-lg py-3 px-4 text-sm placeholder:text-gray-500/80 focus:outline-none focus:ring-2 focus:ring-brand-brown"
                        />
                    </div>

                    <div>
                        <label htmlFor="materialDescription" className="block text-base font-bold text-brand-text mb-2">자료 설명</label>
                        <textarea
                            id="materialDescription"
                            rows={6}
                            placeholder="자료에 대한 설명을 입력해주세요."
                            className="w-full bg-brand-light-gray rounded-lg py-3 px-4 text-sm placeholder:text-gray-500/80 focus:outline-none focus:ring-2 focus:ring-brand-brown resize-none"
                        ></textarea>
                    </div>

                    <div>
                        <label className="block text-base font-bold text-brand-text mb-2">강의 자료</label>
                        <div className="relative flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                <UploadCloud className="w-10 h-10 mb-3 text-gray-400" />
                                <p className="mb-2 text-sm text-center text-gray-500 px-2">
                                    <span className="font-semibold">파일을 드래그</span> 또는 클릭하여 업로드 하세요.
                                </p>
                            </div>
                            <input id="dropzone-file" type="file" className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer" />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="courseSelect" className="block text-base font-bold text-brand-text mb-2">강의 선택</label>
                        <div className="relative">
                            <select
                                id="courseSelect"
                                className="w-full bg-brand-light-gray rounded-lg py-3 px-4 text-sm text-gray-500/80 focus:outline-none focus:ring-2 focus:ring-brand-brown appearance-none"
                                defaultValue=""
                            >
                                <option value="" disabled>강의를 선택해주세요.</option>
                                <option value="course1" className="text-brand-text">입문자를 위한 미술사 강의</option>
                                <option value="course2" className="text-brand-text">현대 미술 스케치 마스터 클래스</option>
                                <option value="course3" className="text-brand-text">디지털 페인팅의 모든 것</option>
                            </select>
                            <ChevronDown size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500/80 pointer-events-none" />
                        </div>
                    </div>

                    <div className="flex justify-end items-center gap-4 pt-4">
                        <Link
                            to="/videos"
                            className="bg-[#e0f5f6] text-brand-text font-bold py-3 px-8 rounded-lg text-base hover:bg-gray-200 transition-colors"
                        >
                            취소
                        </Link>
                        <button
                            type="submit"
                            className="bg-[#0d7b85] text-white font-bold py-3 px-8 rounded-lg text-base hover:opacity-90 transition-opacity"
                        >
                            등록
                        </button>
                    </div>
                </form>
            </div>
        </main>
    );
};

export default Videos;

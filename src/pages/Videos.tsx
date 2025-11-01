import { Link, useOutletContext } from "react-router-dom";
import MaterialsTable from "../components/MaterialsTable";
import { ChevronRight, Search } from 'lucide-react';
import Pagination from "../components/Pagination";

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
        <h1 className="text-3xl font-bold text-brand-text">강의 자료 보관함</h1>
        <div className="flex items-center gap-4 mt-2">
          <p className="text-base font-medium text-brand-text">저장공간</p>
          <p className="text-base text-brand-gray">20.0GB중 15GB 사용</p>
        </div>
      </div>

      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div className="relative flex-grow md:flex-grow-0 md:w-96">
          <input
            type="text"
            placeholder="강의 자료명을 입력해 주세요."
            className="w-full bg-brand-light-gray rounded-lg py-3 px-4 text-sm placeholder:text-gray-500/80 focus:outline-none focus:ring-2 focus:ring-brand-brown"
          />
          <Search size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500/80" />
        </div>
        <Link
          to="/videos/new"
          className="bg-[#0d7b85] text-white font-bold py-3 px-8 rounded-lg text-base hover:opacity-90 transition-opacity w-full md:w-auto flex items-center justify-center"
        >
          Add
        </Link>
      </div>

      <MaterialsTable />
      <Pagination />
    </main>
  );
};

export default Videos;

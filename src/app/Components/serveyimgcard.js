export default function ServeyImgCard({ logoImg, tittle }) {
  return (
    <>
      <div className="min-w-[258px] h-[172.69px] flex flex-col items-center rounded-4xl">
        <div className="w-full h-[70%] flex justify-center items-center rounded-t-4xl border bg-[var(--primary-bg-white)]" style={{borderColor:"#eaeaea"}}>
          <img src={logoImg} name={logoImg} className="h-[85px] w-[204px]"/>
        </div>

        <div className="h-[30%] w-full flex justify-center items-center rounded-b-4xl bg-[var(--primary-bg-red)]" >
          <div className="px-6 py-1 flex gap-2 justify-center items-center rounded-2xl bg-white">
            <span className="font-bold">{tittle}</span>
            <img src="/redserveylog.svg" className="w-[15px] h-[15px]"/>
          </div>
        </div>
      </div>
    </>
  );
}

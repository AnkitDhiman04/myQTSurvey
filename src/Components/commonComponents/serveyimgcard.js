export default function ServeyImgCard({ logoImg, tittle }) {
  return (
    <>
      {/* <div className="min-w-[258px] h-[172.69px] flex flex-col items-center rounded-4xl">
        <div className="w-full h-[70%] flex justify-center items-center rounded-t-4xl border bg-[var(--primary-bg-white)]" style={{borderColor:"#eaeaea"}}>
          <img src={logoImg} name={logoImg} className="h-[85px] w-[204px]"/>
        </div>

        <div className="h-[30%] w-full flex justify-center items-center rounded-b-4xl bg-[var(--primary-bg-red)]" >
          <div className="px-6 py-1 flex gap-2 justify-center items-center rounded-2xl bg-white">
            <span className="font-bold">{tittle}</span>
            <img src="/images/QT.svg"/>
          </div>
        </div>
      </div> */}
      <div className="relative group min-w-[320px] h-[172.69px] flex flex-col items-center shadow-[0px_3px_8px_rgba(0,0,0,0.24)] ">
        <div
          className="w-full h-full flex justify-center items-center border bg-[var(--primary-bg-white)]"
          style={{ borderColor: "#eaeaea" }}
        >
          <img src={logoImg} name={logoImg} className="h-[85px] w-[204px]" />
        </div>

        <div className="absolute inset-0 flex justify-center items-center bg-[var(--primary-bg-red)] opacity-0 group-hover:opacity-100 transition-all duration-400">
          <div className="px-6 py-1 flex gap-2 justify-center items-center rounded-2xl bg-white">
            <span className="font-bold">{tittle}</span>
            <img src="/images/QT.svg" />
          </div>
        </div>
      </div>
    </>
  );
}

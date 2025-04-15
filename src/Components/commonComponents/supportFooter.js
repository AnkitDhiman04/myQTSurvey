// components/Footer.jsx

export default function SupportFooter() {
    return (
      <footer className="" style={{backgroundColor:"#1F1E1F"}}>
        <div className="w-full max-w-[70rem] mx-auto flex flex-col justify-center items-center gap-4 px-4 py-10 text-center text-sm text-white">
          <img src="/images/bg-tilt-light.webp" className="h-8 w-8"/>
          <p className="font-bold text-[13px]">Copyright © Reward Holdings 2012 Onwards</p>
          <div className="flex justify-center items-center gap-2 m-0">
          <img src="/images/footer-Z.svg" className="h-5 w-5"/>
          <p className="font-bold text-[12px] text-gray-500 hover:text-gray-700"> Powered by Zendesk</p>
          </div>
        </div>
      </footer>
    );
  }
  
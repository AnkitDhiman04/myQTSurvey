'use client';

import Marquee from 'react-fast-marquee';

const fakeCashouts = [
  {
    user: 'John***',
    amount: '$5.00',
    method: 'PayPal',
    flag: '/flags/us.png',
    icon: '/icons/paypal.png',
    time: 'a few seconds ago',
  },
  {
    user: 'Emily***',
    amount: '$10.00',
    method: 'Amazon',
    flag: '/flags/uk.png',
    icon: '/icons/amazon.png',
    time: '1 minute ago',
  },
  {
    user: 'Raj***',
    amount: '$3.00',
    method: 'Paytm',
    flag: '/flags/in.png',
    icon: '/icons/paytm.png',
    time: '3 minutes ago',
  },
  // Add more for demo effect
];

const LiveCashouts = () => {
  return (
    <section className="bg-white py-10 border-t">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-2">Live Cashouts</h2>
        <p className="text-center text-gray-500 mb-6">These members just got paid!</p>

        <Marquee gradient={false} speed={50} pauseOnHover={true}>
          {fakeCashouts.map((item, index) => (
            <div
              key={index}
              className="min-w-[250px] mx-2 p-4 bg-gray-50 rounded-xl shadow-sm border border-gray-200"
            >
              <div className="flex items-center gap-3 mb-2">
                <img src={item.flag} alt="flag" className="w-6 h-6 rounded-full" />
                <span className="font-semibold text-gray-800">{item.user}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <img src={item.icon} alt={item.method} className="w-5 h-5" />
                <span>{item.amount}</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">{item.time}</p>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default LiveCashouts;

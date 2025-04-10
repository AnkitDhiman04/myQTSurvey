import "./globals.css";
import Header from './header/header.js'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Font Awesome CDN */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
          integrity="sha512-..."
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body>
        
          <Header />
        
        {children}
        
        <footer style={{ background: "lightgreen" }}>Footer</footer>
      </body>
    </html>
  );
}

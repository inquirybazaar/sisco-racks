import Script from "next/script"

// Nested layout: <html>, <head> and <body> belong only in app/layout.jsx.
export default function InquiryLayout({ children }) {
    return (
        <>
            {/* Microsoft Clarity (inquiry page project) */}
            <Script
                id="clarity-script"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: `(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "z8dfbiqgjy");`,
                }}
            />
            {children}
        </>
    )
}
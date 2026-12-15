// Use the portfolio's own GA4 web stream ID.
const portfolioMeasurementId = '';
if (/^G-[A-Z0-9]+$/.test(portfolioMeasurementId) && location.hostname==='eslamashraf1117-sys.github.io' && location.pathname.startsWith('/Mohamed-Ashraf-Portfolio/')) {
 window.dataLayer=window.dataLayer||[];
 window.gtag=function(){window.dataLayer.push(arguments)};
 gtag('js', new Date());
 gtag('config',portfolioMeasurementId);
 const tag=document.createElement('script');
 tag.async=true;
 tag.src='https://www.googletagmanager.com/gtag/js?id='+portfolioMeasurementId;
 document.head.appendChild(tag);
}

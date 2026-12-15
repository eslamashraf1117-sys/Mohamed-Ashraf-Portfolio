// Use the portfolio's own GA4 web stream ID.
const portfolioMeasurementId = 'G-TT9HCDZYSK';
if (/^G-[A-Z0-9]+$/.test(portfolioMeasurementId) && location.hostname==='eslamashraf1117-sys.github.io' && location.pathname.startsWith('/Mohamed-Ashraf-Portfolio/')) {
 window.dataLayer=window.dataLayer||[];
 let contactMethod='contact';
 document.addEventListener('click',function(e){
   const href=e.target.closest?.('a')?.getAttribute('href')||'';
   contactMethod=href.startsWith('tel:')?'phone':href.startsWith('mailto:')?'email':'contact';
 },true);
 window.gtag=function(){
   if(arguments[0]==='event' && arguments[1]==='contact_click'){
     arguments[2]={item_name:contactMethod};
   }
   window.dataLayer.push(arguments);
 };
 gtag('js', new Date());
 gtag('config',portfolioMeasurementId);
 const tag=document.createElement('script');
 tag.async=true;
 tag.src='https://www.googletagmanager.com/gtag/js?id='+portfolioMeasurementId;
 document.head.appendChild(tag);
}

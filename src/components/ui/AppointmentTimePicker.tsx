
import { useEffect, useId, useRef, useState } from 'react';
import { Clock, ChevronDown, Check } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';
import { appointmentTimes, clinicNow, formatAppointmentTime } from '../../utils/bookingTime';

export function AppointmentTimePicker({date,value,onChange,label,error}:{date:string;value:string;onChange:(time:string)=>void;label:string;error?:string}){
 const {t,lang}=useI18n();
 const id=useId();
 const panel=useRef<HTMLDetailsElement>(null);
 const trigger=useRef<HTMLElement>(null);
 const [now,setNow]=useState(clinicNow);
 useEffect(()=>{const timer=window.setInterval(()=>setNow(clinicNow()),30000);return ()=>clearInterval(timer);},[]);
 useEffect(()=>{if(panel.current)panel.current.open=false;},[date]);
 const times=appointmentTimes(date,now);
 const active=times.includes(value)?value:'';
 const hint=!date?t('booking.chooseDateFirst','اختار اليوم الأول علشان تظهر المواعيد.'):!times.length?t('booking.noTimes','مفيش مواعيد متبقية لليوم ده. اختار يوم تاني.'):t('booking.timeZone','من الأحد للخميس، من ٣ عصرًا لـ٩ مساءً بتوقيت القاهرة. آخر بداية حجز ٨:٤٥ مساءً، والمعاد محتاج تأكيد من ميريت.');
 return <div className="min-w-0 space-y-2">
  <span id={id+'-label'} className="block text-sm font-bold text-text">{label}</span>
  <details ref={panel} className="group rounded-lg border border-border bg-surface text-text transition-colors duration-150 hover:border-border-strong motion-reduce:transition-none" onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();if(panel.current)panel.current.open=false;trigger.current?.focus();}}}>
   <summary ref={trigger} aria-labelledby={id+'-label '+id+'-value'} aria-describedby={id+'-hint'+(error?' '+id+'-error':'')} aria-invalid={!!error} aria-disabled={!times.length} onClick={e=>{if(!times.length)e.preventDefault();else setNow(clinicNow());}} className="flex min-h-12 cursor-pointer list-none items-center gap-3 rounded-lg px-3.5 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
    <Clock className="h-5 w-5 shrink-0 text-primary" aria-hidden />
    <span id={id+'-value'} className="min-w-0 flex-1">{active?formatAppointmentTime(active,lang):t('booking.chooseTime','اختار ساعة الحجز')}</span>
    <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden />
   </summary>
   <div role="group" aria-labelledby={id+'-label'} className="grid max-h-72 grid-cols-2 gap-1.5 overflow-y-auto border-t border-border p-3 sm:grid-cols-4">
    {times.map(time=><button type="button" key={time} aria-pressed={time===active} onClick={()=>{onChange(time);if(panel.current)panel.current.open=false;trigger.current?.focus();}} className={'flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-md border px-2 py-2 text-sm font-bold transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none '+(time===active?'border-primary bg-primary text-primary-ink':'border-border bg-surface text-text hover:border-primary hover:bg-surface-muted')}>
     {time===active&&<Check className="h-3 w-3 shrink-0" aria-hidden/>}<span dir={lang==='ar'?'rtl':'ltr'}>{formatAppointmentTime(time,lang)}</span>
    </button>)}
   </div>
  </details>
  <p id={id+'-hint'} className="m-0 text-xs leading-relaxed text-text-muted">{hint}</p>
  {error&&<p id={id+'-error'} role="alert" className="m-0 text-sm font-bold text-note-text">{error}</p>}
 </div>;
}

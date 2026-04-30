'use client';
import { useState, useRef, useEffect } from 'react';
import s from './Collapse.module.css';

export default function Collapse({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const contentRef = useRef(null);
  const [height, setHeight] = useState(defaultOpen ? 'none' : '0px');

  useEffect(() => {
    if (contentRef.current) setHeight(open ? `${contentRef.current.scrollHeight}px` : '0px');
  }, [open]);

  return (
    <div className={s.wrapper} data-testid="collapse">
      <button className={s.header} type="button" onClick={() => setOpen(p => !p)} aria-expanded={open}>
        <span>{title}</span>
        <span className={`${s.chevron}${open ? ` ${s.open}` : ''}`} aria-hidden="true">›</span>
      </button>
      <div className={s.body} ref={contentRef} style={{ maxHeight: height }} role="region">
        <div className={s.inner}>{children}</div>
      </div>
    </div>
  );
}

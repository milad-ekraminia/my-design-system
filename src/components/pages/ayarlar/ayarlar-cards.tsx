import React from 'react'
import './ayarlar.scss'
import { ayarlarCards } from '@/helpers/data/ayarlar';
import { Button } from '@/components/ui/button/button';
export const AyarLarCards = () => {
  return <div className="ayarlar-cards-wrapper">{ayarlarCards.map(item=>(
    <div key={item.id} className="ayarlar-card-item">
        <div className="card-info">
        <h2 className="card-title">{item.title}</h2>
        <p className="card-desscription">{item.deescription}</p>
        </div>
        <Button variant='secondary'>
            {item.btnText}
        </Button>

    </div>
  ))}</div>;
}

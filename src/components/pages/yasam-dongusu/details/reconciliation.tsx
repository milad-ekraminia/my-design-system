import DetailsCardWrapper from '../details-card-wrapper';
import { DetailsWrapper } from '../details-wrapper'
import { stepData } from '@/helpers/data/yasam-dongusu';

const Reconciliation = () => {
  const test = stepData[4];
  console.log(test.data)
  return (
    <DetailsWrapper title={test.title}>
      <div className='details-card-wrapper'>
      <DetailsCardWrapper>
        {/* {data.data.details.map} */}
        <h1>hello</h1>
      </DetailsCardWrapper>
      </div>
    </DetailsWrapper>
  )
}

export default Reconciliation
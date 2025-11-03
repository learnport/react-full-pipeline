import moment from 'moment/moment';
import { ButtonDefault } from '@/components/buttons/button-default';
import { Text } from '@/components/text/title';
import './style.css';

const AuthModalHeader = () => {
  return (
    <div>
      <div>1213</div>
      <Text />
      <ButtonDefault text="Submit" onClick={() => alert(1)} />
      <time>{moment(Date.now()).format()}</time>
    </div>
  );
};

export { AuthModalHeader };

import './style.css';
import { Text } from '@/components/text/title';
import { useEffect } from 'react';
import { ButtonDefault } from '@/components/buttons/button-default';
import moment from 'moment/moment';


const AuthModalHeader = () => {
  useEffect(() => {
    console.log('start');
  }, []);

  return (
    <div>
      <Text  />
      <ButtonDefault text="Submit" onClick={() => alert(1)} />
      <time>{moment(Date.now()).format()}</time>
    </div>
  );
};

export {
  AuthModalHeader
};

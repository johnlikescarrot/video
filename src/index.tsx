import {registerRoot} from 'remotion';
import {Composition} from 'remotion';
import {Video, videoMetadata} from './Video';

const Root: React.FC = () => <Composition id="Main" component={Video} {...videoMetadata} />;
registerRoot(Root);

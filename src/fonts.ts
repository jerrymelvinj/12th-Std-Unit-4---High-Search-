import {loadFont as loadTamil} from '@remotion/google-fonts/NotoSerifTamil';
import {loadFont as loadJakarta} from '@remotion/google-fonts/PlusJakartaSans';

export const TAMIL = loadTamil('normal', {
  weights: ['400', '600', '700', '900'],
  subsets: ['tamil', 'latin'],
}).fontFamily;

export const SANS = loadJakarta('normal', {
  weights: ['400', '500', '700', '800'],
  subsets: ['latin'],
}).fontFamily;

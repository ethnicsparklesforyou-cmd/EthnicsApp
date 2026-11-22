import React from 'react';
import {
  Image,
  StyleSheet,
  View,
  type StyleProp,
  type ViewProps,
  type ViewStyle,
} from 'react-native';
import { getBrandGradientUri } from '../../theme/brand';

// Tarazuri Signature Luxury Gradient — 24K Radiant Gold (#EEA74B) -> Sunset Amber (#E19154) -> Royal Amethyst Ruby (#982E5F) -> Velvet Imperial Purple (#4D1060)
const ORIGINAL_GRADIENT =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAAQCAYAAAD506FJAAAACXBIWXMAAAPoAAAD6AG1e1JrAAADbElEQVR4nO3bd1+XZRTHcR+CIiKIiEQIImrT9rJpyubHhnPu63YPnDhx7723KE4qK8u2ZduyaWVlWYlbw/IpfHpd3r8H0R/nj/dTuF7XOef77XCzdTA3D3lD+Pdg3IH8yP58/tlXENkbudFSGNlTyI3dRbe0N3vFtO8qpn2nV8LfO+K2l0a2lXJ9q1fG9S1xm2Nc8zbFuLax/JarG7wKrq6PW1fJlbVxa7wqrqyu4rK3qprLK+NW1HDJW+7VcmlZLReXenVcXBK3uJ4Li+IWesKFBcJ5b75yfl7c3IA2b47naJvtaGtynGsKOTcr8tfMkD9nhPwxPeTstJCzU0N+bwz5rTHkzJSQM5NDfp0U8stEx88THKfHO043OH5qcPw4zvHDWMepMY5Tox3fj3J8N9LxrTfC8c1wx9fDHF8NdZwMHSed40vn+CJwnFDHCXF8Xh/wWV3Ap7UBn3g1AR9XB3xUFfBhZcDxioDj5QEfxALejwUcKws4VhrwXknAu8UB7xQFvF0Yeasg4M38gDeGBBwdHHD0eeX1Qcprg5QjzylHnlVefUZ55Wnl5aeUw08qhwcqLw1UXnxCeeFxpfUxpfVR5dAjysGHlQPeQ8r+B5V9Dyh771da7hNaBgh7Bgi77xWa7xGa7xZ23SXsvFPYcYew3esvbOsnbO0nbOkrbO4rbPLyhI15woY8YX0fYV0fYa2XK6zJFVbnCqt6Cyt7Cyu8HGF5jrAsR1iaLSzJFhZnC4t6RRb2EhZkCfOzhHlZwtzbI3MyhdmZQlOmMOs2YWbcjAxheoYwLUOY2lNo7ClM8dKFyenCpHRlYg9lQg9lvJemNKQp49KUsd2VMd2V0V6qMipVGZmqjOimDO+mDPNSlKEpSpiiuGQlSFY0WZGukfquSl2SUpuk1CQp1V0iVV2UykSlIlEpT1RinSNlnZXSBKUkQSlOUIo6RQo7KQUdlfyOSgd7AOwBsAdA7AGwH4D9AOwHIPYDsBHARgAbAcRGANsB2A7AdgBiOwBbAtoS0JaAYktAuwLYFcCuAGJXADsD2hnQzoBiZ0DLAVgOwHIAYjkACwJZEMiCQGJBIEsCWhLQkoBqSUCLAlsU2KLAalFg6wJYF8C6AGpdACsDWRnIykBqZSBrA1ob0NqAam1AqwNbHdjqwPq/qQP/B2By79wXirmDAAAAAElFTkSuQmCC';

// Follows the brand theme from Admin → Theme & Colors (original artwork when the default theme is active)
export const PURPLE_PINK_GRADIENT = getBrandGradientUri(ORIGINAL_GRADIENT);
export const TARAZURI_GRADIENT = PURPLE_PINK_GRADIENT;

export interface AppGradientProps extends ViewProps {
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
}

export function AppGradient({ style, children, ...rest }: AppGradientProps) {
  return (
    <View style={[styles.container, style]} {...rest}>
      <Image
        source={{ uri: PURPLE_PINK_GRADIENT }}
        style={StyleSheet.absoluteFill}
        resizeMode="stretch"
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    position: 'relative',
  },
});

export default AppGradient;

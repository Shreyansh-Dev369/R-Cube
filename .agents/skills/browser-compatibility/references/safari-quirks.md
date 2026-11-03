# Safari & WebKit Specific Quirks

1. **Flexbox Gap in Legacy WebKit**: Always test flex gap spacing. In older WebKit runtimes, use margin fallbacks or CSS Grid.
2. **Overflow-Hidden with Border-Radius**: In Safari, child elements sometimes leak past rounded corners during CSS 3D transforms. Fix with:
   ```css
   .parent {
     border-radius: 16px;
     overflow: hidden;
     transform: translateZ(0);
     -webkit-mask-image: -webkit-radial-gradient(white, black);
   }
   ```
3. **Audio Autoplay Restrictions**: iOS Safari strictly blocks all audio and video autoplay with sound unless initiated by a direct user tap event.
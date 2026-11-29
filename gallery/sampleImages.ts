import { ImageSourcePropType } from 'react-native';

const png = (data: string): ImageSourcePropType => ({ uri: `data:image/png;base64,${data}` });

/** Tiny gradient PNGs embedded as data URIs, so image demos work offline (no network in the e2e). */
export const sampleImages = {
  sunset: png(
    'iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAIAAABvFaqvAAAAvUlEQVR4nK3Mj2aCYRjG4edIM9+/93tr1dckMclEZhJJksgkkSQxScZMB/brOYj7OoDLqCW8JCQpeUpIiRmNjGZGlfOW083pFfQL3gsGgWHgIzAqGZd8lnxFJpFpZFY3ycLcI8XCwiPFwtIjxcKqYZKFtUeKhY1HioXvV5MsbD1SLOw8UizsmyZZOHikWDh6pFg4tUyycPZIsXDxSLHw0zbJwtUjxcLNI8XCvTLJwq9HioU/jxQL/x2TLDw6Tz+ScJX8cSZ9AAAAAElFTkSuQmCC',
  ),
  ocean: png(
    'iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAIAAABvFaqvAAAAn0lEQVR4nK3MgQkBAABE0T+zRJJEkkSSRJJIkkiSSJJI1jo3xL0BHhREUZREWVREVdREXTREU7REW3REV/REXwzEUIzEWEzEVMzEXGSWhaPIsnQUWVaOIsvaUWTZOIosW0eRZecosuwdRZaDo8hydBRZTo4iy9lRZLk4iixXR5Hl5iiy3B1FloejyPJ0FFlejiLL21Fk+TiKLF9HkeWnP2zgnO4mN/SFAAAAAElFTkSuQmCC',
  ),
  forest: png(
    'iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAIAAABvFaqvAAAA7UlEQVR4nK3MbUrCAAAG4PcKlX0sTTOzTM0stbzcpnNzm5vzv4goEhEhhkSIRCIhEkWESIQSIhKRRHSFPMT7HODBUrGwXCqslG1HxXZU7dVafu08v35hbVxawpUl1M3Nhum8Nl3N3NZNzn1reFqGp21s3+nee32no/u62u6D5u9poCz+fhaUZe8xC8qy/6SCsgSeVVCWgxcVlCX4qoCyBAcKKEtoqICyhN8yoCyH7xlQlshIBmU5GsugLNEPGZQlOkmDshxP06AsJ7NFxFhinylQlvhXCpQl8S2BsiTmEijL6Y8EynL2K4KyJP/Ef+WqN8a05IDXAAAAAElFTkSuQmCC',
  ),
  grape: png(
    'iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAIAAABvFaqvAAAA7klEQVR4nK3MjUZDYQAG4PeGMikzSTNJpkmS2cxkmsxkSpKUpAvIzEwkMzMzyUQySZIkkiRJkrTv55zzne+ca+gm3ucCHhyNDKuRYW1U1MdEY1wcR8VJTJ5OyOakbE3Jdlx1Eqo7rXoz6mxWnyd1f05fpPTlvHO14AwWnesl5ybt3mZcUJa7rAvKcp/zQFke8h4oy+OyB8ryVPBAWZ5XDCjLS9GAsryuGlCWt5IBZXkv+6AsH2s+KMtnxQdl+Vr3QVm+Nywoy8+mBWX53bKgLH/bFpRF7gSgLHo3AGVx9wJQFrMfgLLYgxCUJTwM/wEgc3qp7mxuDwAAAABJRU5ErkJggg==',
  ),
};

export const sampleImageList = [sampleImages.sunset, sampleImages.ocean, sampleImages.forest, sampleImages.grape];

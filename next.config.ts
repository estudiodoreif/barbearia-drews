import type { NextConfig } from "next";

/**
 * Imagens: configurado para gastar pouco da cota grátis de transformações da
 * Vercel (5.000 por mês no plano Hobby).
 *
 * - `minimumCacheTTL`: as fotos são passadas como caminho em texto, sem
 *   cabeçalho de cache longo, então o padrão do Next 16 (4 horas) fazia cada
 *   versão de cada foto ser gerada de novo várias vezes por dia. Com 31 dias,
 *   cada versão é gerada uma vez por mês. Ao trocar uma foto, salve com outro
 *   nome para ela aparecer na hora.
 * - `deviceSizes` e `imageSizes`: o padrão gera até 15 larguras por foto. Estas
 *   6 cobrem os tamanhos usados no layout (de 200px a 100vw), e as fotos de
 *   origem não passam de ~1400px de largura.
 *
 * Continua sem o bloco que liberava SVG no otimizador (`dangerouslyAllowSVG` +
 * CSP + `contentDispositionType`), necessário enquanto os produtos da Loja eram
 * vetores desenhados neste repositório. Com os mockups fotográficos, nenhum
 * SVG passa mais pelo `<Image>` — e manter a permissão ligada sem uso só
 * deixaria uma porta aberta de graça.
 */
const nextConfig: NextConfig = {
  images: {
    minimumCacheTTL: 2678400, // 31 dias
    deviceSizes: [640, 828, 1080, 1920],
    imageSizes: [256, 384],
  },
};

export default nextConfig;

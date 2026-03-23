import { useMemo, useState } from 'react';

export default function SketchToRenderDeliverySiteV2() {
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [copiedPrompt, setCopiedPrompt] = useState('');

  const startSteps = [
    'Escolha a imagem base que você quer transformar.',
    'Selecione a família de prompt mais adequada ao objetivo da cena.',
    'Copie o prompt completo e cole junto com a imagem na IA de sua preferência.',
    'Ajuste o bloco de clima, horário ou linguagem visual quando quiser direcionar melhor o resultado.',
    'Use os bônus como blocos de reforço para preservar o projeto e elevar a qualidade final.',
  ];

  const promptLibrary = useMemo(
    () => ({
      'Prompt Mestre Universal de Arquitetura': `Transform this image into a premium hyper-realistic architectural photograph, preserving the original project with absolute fidelity. Maintain the exact architectural identity, massing, openings, proportions, structural logic, composition, and spatial reading of the original image. Do not redesign, reinterpret, modernize, simplify, or stylize the project. Elevate only realism, material credibility, light behavior, atmosphere, and presentation quality. The final result must feel like a professionally art-directed architecture photograph captured for a high-end publication or top-tier client presentation, with believable materials, controlled contrast, natural reflections, refined tonal balance, elegant depth, and a sophisticated architectural presence.`,
      'Preservação Absoluta do Projeto': `Transform this image into a highly realistic architectural photograph while preserving the original project with rigorous discipline. Do not alter the architecture, façade composition, proportions, openings, rooflines, layout logic, or material identity. Respect the exact color palette, finish hierarchy, and formal language of the design. The image should become more realistic, more tactile, and more professional, but never different in design. The final result must communicate precision, trust, authorship, and architectural integrity, as if photographed by a world-class architecture photographer for a demanding client review.`,
      'Composição Intocável': `Refine this image into a premium architectural photograph while preserving the exact original framing, lens perspective, crop, subject placement, visual hierarchy, and camera distance. Do not widen the composition, zoom out, zoom in, reposition the building, or modify the relative scale of foreground and background. The project must occupy the exact same compositional role. Improve only realism, light behavior, material response, and photographic quality. The final result must look like the same shot, but captured in real life under exceptional architectural photography standards.`,
      'Materiais Fiéis ao Projeto': `Transform this image into a photorealistic architectural presentation while preserving every visible material exactly as designed. Maintain the authentic identity of wood, stone, concrete, plaster, metal, glass, ceramic, or composite finishes. Do not replace materials or change tones arbitrarily. Instead, intensify realism through subtle imperfections, nuanced surface response, authentic reflectivity, tactile depth, and proper interaction with light. The final image must feel materially honest, architecturally mature, and premium without exaggeration.`,
      'Realismo sem Redesign': `Enhance this image with a strong realism upgrade while keeping the architecture completely unchanged. Do not add new elements, reshape volumes, change openings, reinterpret style, or introduce decorative additions. Focus exclusively on believable light, premium textures, refined tonal control, real-world material behavior, and elevated photographic credibility. The final image must communicate that the project itself was already strong — now it is simply being presented at the level it deserves.`,
      'Fotografia Profissional de Arquitetura': `Transform this image into a high-end architectural photograph with the visual language of Architectural Digest, Elle Decor, or an international architecture monograph. Preserve the original project entirely, but elevate the image through realistic lens behavior, elegant exposure balance, controlled highlights, lifted but disciplined shadows, refined material response, and believable spatial depth. Avoid any synthetic CGI look. The final image must feel editorial, premium, restrained, and absolutely real.`,
      'Refinamento Editorial Sofisticado': `Transform this image into an editorial-grade architectural visual, preserving the project faithfully while introducing a more sophisticated visual atmosphere. Use refined tonal transitions, calm yet intentional contrast, subtle depth, clean reflections, and mature material rendering. The image should feel curated and visually intelligent, suitable for an international architecture feature, a luxury portfolio, or a design award submission. No visual noise, no artificial drama, no cheap luxury clichés.`,
      'Textura Nobre e Tátil': `Enhance this image with a strong emphasis on noble material texture and tactile realism, while preserving the original design exactly. Make wood feel richer, concrete more mineral, stone more substantial, glass more layered, and metals more precise and premium. Add realism through restrained microtexture, subtle imperfections, natural variance, and refined light-material interaction. The final image should invite the viewer to almost feel the surfaces, while remaining elegant, clean, and architecturally disciplined.`,
      'Imagem com Mais Presença e Autoridade': `Transform this image into an architectural presentation with more visual authority and premium presence, without altering the design. Preserve the project, but increase its perceived quality through stronger realism, cleaner hierarchy, better material definition, controlled light, and more mature atmospheric balance. The final image should feel calm, confident, and expensive — the kind of presentation that immediately raises trust in the architect and in the project itself.`,
      'Render para Fotografia Real': `Convert this render into a convincing real-world architecture photograph. Eliminate any remaining CGI cues such as plastic textures, perfect surfaces, artificial reflections, sterile edges, exaggerated contrast, or unrealistic sharpness. Preserve the project completely, but make every surface, every shadow transition, and every reflective element behave like real-world architecture under a professional lens. The final image must be impossible to classify as a render at first glance.`,
      'Clareza Premium sem Exagero': `Refine this image with premium clarity and high-end realism, while preserving softness and natural photographic behavior. Avoid oversharpening, harsh HDR, fake texture exaggeration, or artificial crispness. Preserve the architecture exactly, but improve legibility of details, material hierarchy, edge precision, and tonal balance. The final result should feel elegant, resolved, and highly professional — clear, but never aggressive.`,
      'Atmosfera de Revista Internacional': `Transform this image into a refined international editorial architecture photograph. Maintain the original project exactly, but elevate the image through carefully controlled light, premium material fidelity, subtle atmospheric cohesion, elegant shadows, and visual restraint. The image should feel worthy of publication in an international design magazine, with quiet confidence, visual maturity, and no unnecessary spectacle.`,
      'Arquitetura com Linguagem de Luxo Discreto': `Enhance this image with the visual language of discreet luxury. Preserve the architecture exactly as designed, but refine the image so that everything feels more sophisticated, more expensive, and more convincing through restraint. Use believable material response, balanced light, elegant proportions, clean surfaces, and a calm architectural atmosphere. The final result must suggest high value through refinement, not through excess.`,
      'Controle Total de Luz e Material': `Transform this image into a premium architectural photograph with exceptional control over light and material interaction. Preserve the project fully, but refine the scene so that each material responds accurately to light, each volume reads clearly, and every important architectural decision gains more visual intelligence. The final image should feel intentional, refined, and suitable for elite client presentation.`,
      'Visual para Cliente Exigente': `Refine this image into a presentation-grade architectural visual for an extremely demanding client. Preserve the project exactly, but increase realism, polish, precision, and premium clarity. The architecture must feel robust, well resolved, elegant, and fully believable. The final image should communicate that the project is serious, expensive, and worthy of confidence.`,
      'Minimalismo Premium Realista': `Transform this image into a premium minimalist architectural photograph, preserving the original project while increasing realism, calmness, visual balance, and material purity. Eliminate visual noise, artificial drama, decorative overload, and cheap render qualities. The final image must feel timeless, composed, elegant, and quietly luxurious.`,
      'Sofisticação Brasileira Contemporânea': `Transform this image into a premium contemporary Brazilian architectural photograph, preserving the original project while reinforcing the elegance of warm wood, tactile concrete, refined stone, large glass surfaces, lush but controlled landscaping, and tropical-modern atmosphere. The image should feel rooted in Brazilian sophistication, with warmth, openness, and architectural maturity.`,
      'Arquitetura com Autoridade Visual': `Enhance this image so the architecture feels more authoritative, more intentional, and more professionally presented, without changing the design. Strengthen realism, hierarchy, surface depth, and compositional focus. The final result must feel like an architecture image signed by a serious office with international standards and high design confidence.`,
      'Conversão Premium para Portfólio': `Transform this image into a premium portfolio-grade architectural visual. Preserve the original project faithfully, but refine the image so it feels more curated, more elegant, and more powerful as a portfolio piece. Increase realism, material credibility, atmospheric discipline, and editorial polish. The final result must feel suitable for a monograph, competition, or award entry.`,
      'Base Técnica para Qualquer Cena': `Transform this image into a premium architectural photograph while preserving the project exactly as designed. Use this prompt as a technical base for any scene: strong realism, disciplined composition, refined materials, balanced contrast, believable light, subtle depth, premium atmosphere, and zero redesign. The final result must feel real, elegant, and visually trustworthy.`,
      'Nascer do Sol Suave': `Transform this image into a hyper-realistic architectural photograph at sunrise, preserving the original project and composition exactly. Use a soft early-morning sky with delicate warm light just beginning to touch the architecture, subtle golden highlights on selected surfaces, cool residual ambient tones in the shadows, calm atmosphere, light morning haze if appropriate, and a fresh, serene mood. The final image must feel optimistic, refined, and naturally luminous, like a project being quietly revealed by the first light of day.`,
      'Manhã Clara e Fresca': `Transform this image into a premium architectural photograph on a clear, fresh morning. Preserve the original project exactly, but give the scene crisp natural light, clean sky, balanced contrast, soft-to-moderate shadows, and highly readable materials. The mood should feel awake, elegant, and healthy — not harsh, not overexposed, just beautifully clear and architecturally honest.`,
      'Luz de Meio da Manhã Elegante': `Transform this image into a refined architectural photograph captured in the middle of the morning, when the natural light is strong but still elegant. Preserve the original project with full fidelity, while using soft yet defined daylight, controlled shadow edges, highly visible material detail, and a bright premium atmosphere. The final result should feel ideal for editorial documentation of architecture: clear, real, beautiful, and sophisticated.`,
      'Meio-Dia Limpo e Preciso': `Transform this image into a clean, precise architectural photograph under bright midday conditions. Preserve the architecture and composition exactly, but refine the scene with strong daylight, rigorous material clarity, realistic light bounce, disciplined highlights, and crisp but not overly harsh shadows. The final image should feel highly technical, premium, and honest — the architecture standing confidently under full daylight.`,
      'Tarde Clara e Sofisticada': `Transform this image into a premium architectural photograph during a clear late afternoon, before golden hour. Preserve the original project, but give the scene warm neutral light, elegant depth, refined shadow behavior, and a more relaxed, upscale atmosphere. The materials should feel rich and legible, with a calm visual warmth beginning to emerge without becoming overtly golden.`,
      'Golden Hour Quente': `Transform this image into a premium golden hour architectural photograph, preserving the original project exactly. Use warm low-angle sunlight, long soft shadows, gentle highlights across key materials, subtle contrast, and a visually seductive late-afternoon glow. The final image should feel rich, aspirational, and highly desirable, but still believable and architecturally disciplined.`,
      'Fim de Tarde Sofisticado': `Transform this image into a late-afternoon architectural photograph with refined warmth and premium mood. Preserve the original architecture, but use softer sunlight, elegant contrast, natural warmth on wood and stone, and a slightly more emotional atmosphere. The image should feel like the ideal moment to present a residence, hospitality project, or luxury exterior with beauty and calm authority.`,
      'Entardecer Editorial': `Transform this image into an editorial-quality architectural photograph at dusk, preserving the original project exactly. Use a delicate transition between late daylight and early evening, with soft ambient light, subtle color complexity in the sky, and controlled warm highlights where appropriate. The final image should feel emotionally rich, visually intelligent, and publication-worthy.`,
      'Início da Hora Azul': `Transform this image into a premium architectural photograph at the beginning of blue hour, preserving the project with full fidelity. Keep the sky still relatively luminous, with a refined blue gradient, visible residual ambient light, and warm interior or exterior architectural lighting just beginning to dominate. The final image should feel elegant, magical, and balanced — neither daylight nor full night, but that ideal transitional moment architects love.`,
      'Hora Azul Clássica': `Transform this image into a high-end blue hour architectural photograph, preserving the original project and framing. Use a calm deepening sky, refined cool ambient tones, warm artificial lighting within the architecture, soft contrast, and premium material readability. The final scene must feel cinematic in the best architectural sense: composed, luxurious, calm, and entirely believable.`,
      'Noite Elegante de Arquitetura': `Transform this image into a refined night-time architectural photograph, preserving the project with total fidelity. Use layered architectural lighting, warm interior glow, refined façade illumination, visible material definition, and a sophisticated nocturnal atmosphere. Avoid deep black voids or theatrical over-lighting. The final image should feel like a luxurious architectural night shoot executed with exceptional taste.`,
      'Noite Premium com Iluminação Quente': `Transform this image into a premium night architectural scene dominated by warm, welcoming light. Preserve the original design, but activate the architecture through elegant warm lighting on key planes, openings, landscape accents, and circulation paths. The final image must feel intimate, upscale, and emotionally inviting, with light used as an architectural material.`,
      'Manhã Fria e Sofisticada': `Transform this image into a premium architectural photograph with a cool, refined morning atmosphere. Preserve the architecture and composition exactly, but shift the mood toward crisp air, cooler daylight, slightly bluish ambient tones, soft clarity, and restrained elegance. The image should feel intellectually sophisticated, clean, and architecturally sharp.`,
      'Atmosfera Quente e Acolhedora': `Transform this image into a warm, inviting, premium architectural visual. Preserve the project exactly, but use a warmer tonal palette, gentle highlights, soft luminous atmosphere, and richer material warmth. The final image should feel welcoming, human, luxurious, and emotionally comfortable without becoming orange or artificial.`,
      'Atmosfera Fria e Contemporânea': `Transform this image into a premium architectural photograph with a cool contemporary atmosphere. Preserve the project, but create a more restrained, slightly colder mood with clean light, subtle blue-grey ambient tonality, and a refined modern sensibility. The final image should feel sophisticated, architectural, and globally current.`,
      'Nublado Sofisticado': `Transform this image into a premium architectural photograph under a sophisticated overcast sky. Preserve the project exactly, but use soft diffuse light, extremely balanced material visibility, lifted shadows, minimal glare, and a calm editorial atmosphere. The final result should feel elegant, understated, and perfect for appreciating architecture without dramatic sunlight.`,
      'Pós-Chuva com Reflexos Nobres': `Transform this image into a premium post-rain architectural scene, preserving the original project and composition. Use wet surfaces, subtle reflections on stone or pavement, softened atmosphere, richer saturation in materials, and a controlled cinematic mood. The image should feel sensual and elevated, as if the architecture became even more beautiful after the rain passed.`,
      'Chuva Cinematográfica de Alto Padrão': `Transform this image into a premium rainy architectural scene, preserving the project exactly. Use visible rain, wet materials, luminous reflections, softened atmosphere, refined contrast, and sophisticated environmental realism. The rain must feel elegant, not chaotic. The final image should suggest luxury, mood, and atmosphere with full architectural credibility.`,
      'Céu Tropical Vivo': `Transform this image into a premium architectural photograph under a vivid tropical sky, preserving the original project with total fidelity. Use luminous blue atmosphere, energized yet elegant vegetation, and a clean, aspirational Brazilian outdoor feeling. The image should feel alive, desirable, and rich without becoming cartoonish.`,
      'Escuro Dramático com Controle': `Transform this image into a darker, more dramatic architectural photograph while preserving the original project and maintaining full readability where it matters. Use deeper shadow zones, stronger contrast, more focused light, and a more intense visual mood — but keep the result premium, refined, and architecturally coherent. The scene should feel powerful and moody, not cheap or excessively cinematic.`,
      'Sofisticado Premium': `Transform this image into a premium architectural photograph with an unmistakably sophisticated presence. Preserve the original project, but elevate everything through subtle luxury, mature tonal discipline, refined textures, elegant light, and controlled atmosphere. The final result must feel expensive, cultured, and internationally relevant.`,
      'Simples Elegante': `Transform this image into an elegant, quietly refined architectural photograph. Preserve the project exactly, but reduce visual noise and emphasize restraint, proportion, clarity, natural light, and calm material beauty. The final image must prove that simplicity can feel highly premium when handled with intelligence.`,
      'Brasileiro Contemporâneo': `Transform this image into a premium architectural visual with a contemporary Brazilian sensibility. Preserve the design exactly, but highlight warmth, openness, tactility, tropical-modern atmosphere, elegant landscaping, and an indoor-outdoor relationship typical of high-end Brazilian architecture. The image should feel local, authentic, and globally sophisticated.`,
      'Minimalista de Luxo': `Transform this image into a premium minimalist luxury architectural photograph. Preserve the project completely, but refine it through silence, order, visual purity, material precision, and calm light. Remove any sense of clutter or visual excess. The final image must feel expensive precisely because it is disciplined.`,
      'Escuro e Dramático': `Transform this image into a dark, moody, premium architectural visual. Preserve the design exactly, but intensify contrast, deepen atmosphere, and create a more dramatic emotional tone through selective lighting and more controlled darkness. The final result should feel like architecture with cinematic gravity — but still rooted in realism and elegance.`,
      'Claro e Acolhedor': `Transform this image into a bright, welcoming, premium architectural photograph. Preserve the original design, but fill the scene with luminous atmosphere, soft contrast, comfortable warmth, and clean material visibility. The final result should feel uplifting, desirable, and easy to love — ideal for residential or hospitality presentation.`,
      'Editorial de Revista': `Transform this image into a magazine-ready editorial architecture photograph. Preserve the project exactly, but refine the mood, exposure, contrast, and overall composition so the image feels carefully selected and expertly photographed for a feature story. It must feel intellectually composed and visually mature.`,
      'Comercial de Alto Impacto': `Transform this image into a premium commercial architecture visual designed to impress immediately. Preserve the project, but intensify clarity, desirability, light discipline, and material richness so the architecture feels strong, valuable, and presentation-ready for clients, campaigns, or sales materials.`,
      'Luxo Discreto Internacional': `Transform this image into an architectural visual with the language of discreet international luxury. Preserve the project exactly, but give the image more refinement, more maturity, and more global sophistication through controlled light, nuanced materials, and calm confidence. The final result should feel at home in São Paulo, Miami, Milan, Dubai, or London.`,
      'Residência Viva e Desejável': `Transform this image into a premium residential photograph full of life and desirability, while preserving the architecture completely. Use healthier vegetation, more human warmth, richer daylight or soft atmospheric light, and emotionally attractive realism. The final image should feel like a place someone deeply wants to live in.`,
      'Sobriedade Arquitetônica': `Transform this image into a restrained and sober architectural photograph. Preserve the project exactly, but refine the image so it feels serious, mature, calm, and grounded. No visual excess, no exaggerated colors, no forced emotion. The final image must communicate architectural intelligence and confidence.`,
      'Atmosfera de Hospitality de Luxo': `Transform this image into a luxury hospitality-grade architectural visual. Preserve the project, but heighten atmosphere, softness, refinement, and a sense of premium experience. The final image should feel like a boutique hotel, private club, or resort presentation — elegant, aspirational, and deeply polished.`,
      'Atmosfera de Casa Brasileira de Alto Padrão': `Transform this image into a premium Brazilian high-end residential visual. Preserve the original project, but emphasize warm materials, comfort, integration with landscape, tropical sophistication, and a confident but relaxed luxury. The final image should feel like real Brazilian high-end living, not imported cliché.`,
      'Elegância Monocromática': `Transform this image into a premium architectural visual with a restrained monochromatic elegance. Preserve the architecture, but simplify the tonal range toward refined neutrals, clean shadows, material subtlety, and controlled visual harmony. The final result should feel calm, intelligent, and highly sophisticated.`,
      'Atmosfera Quente Internacional': `Transform this image into a warm, internationally sophisticated architectural photograph. Preserve the project exactly, but use richer warmth, beautiful glow, subtle golden tonality, and a comfortable premium mood. The final image should feel luxurious and welcoming, suitable for global architecture and hospitality imagery.`,
      'Atmosfera Fria Editorial': `Transform this image into a cool-toned editorial architectural photograph. Preserve the design completely, but shift the atmosphere toward a cooler, more intellectual, more restrained visual mood. The final result should feel precise, contemporary, elevated, and globally relevant.`,
      'Arquitetura Mais Viva': `Transform this image into a more vibrant and alive architectural visual while preserving the project exactly. Increase natural energy through healthier vegetation, brighter light logic, stronger but elegant contrast, richer materials, and more visual freshness. The architecture must feel more alive without feeling artificial.`,
      'Arquitetura Mais Sóbria': `Transform this image into a more sober, premium, controlled architectural photograph. Preserve the project, but reduce visual intensity, color saturation, and emotional excess. Emphasize clarity, materials, structure, and calm atmosphere. The final image should feel more serious and more architecturally mature.`,
      'Visual Assinado por Grande Escritório': `Transform this image into an architectural visual with the presence and authority of a major international office. Preserve the design exactly, but refine the image so it feels more intentional, more polished, more premium, and more globally credible. The final image should suggest design leadership and high standards.`,
      'Visual de Obra Monumental': `Transform this image into a premium architectural presentation with monumental presence. Preserve the project, but give it more scale, gravity, and visual authority through composition, contrast, light discipline, and material robustness. The final image should feel like architecture that matters.`,
      'Para Cliente Final': `Transform this image into a premium client-facing architectural visual. Preserve the project exactly, but make it easier to understand, more emotionally attractive, and more persuasive. The final image should feel clear, desirable, elegant, and trustworthy — ideal for helping a client immediately feel that the project is beautiful and valuable.`,
      'Para Aprovação de Projeto': `Transform this image into a clean, highly legible architectural presentation for project approval. Preserve the design with full fidelity, but optimize material readability, compositional clarity, balanced light, and presentation polish. The final image should remove doubt and increase confidence.`,
      'Para Portfólio do Escritório': `Transform this image into a portfolio-grade architectural visual that represents the work of a sophisticated design office. Preserve the project exactly, but elevate realism, atmosphere, material intelligence, and visual authority. The final image should feel worth showing as a signature piece.`,
      'Para Instagram Premium': `Transform this image into a visually magnetic architectural image suitable for premium social media, preserving the project exactly while maximizing immediate visual appeal, elegance, realism, and clean impact. It should stop the scroll without looking cheap or overprocessed.`,
      'Para Landing Page': `Transform this image into a premium architectural hero visual for a landing page. Preserve the project completely, but strengthen clarity, focal impact, aspiration, trust, and first-screen desirability. The image should feel highly usable for conversion while remaining architecturally elegant.`,
      'Para Campanha Publicitária': `Transform this image into a campaign-ready architectural visual. Preserve the architecture, but make the image feel more art-directed, more luxurious, more desirable, and more commercially powerful. The final result should feel like a global architecture or luxury real estate ad.`,
      'Para Capa de Produto': `Transform this scene into a high-impact product-cover architectural image. Preserve the project, but maximize hierarchy, premium realism, polished balance, and strong cover presence. The final image should feel memorable, clean, and instantly premium.`,
      'Para Material Imobiliário': `Transform this image into a premium architectural visual suitable for luxury real estate materials. Preserve the project exactly, but make it more inviting, more valuable, and more commercially attractive through refined realism, clean light, warm atmosphere, and strong readability.`,
      'Para Folder de Apresentação': `Transform this image into a polished architectural visual designed for presentation folders, brochures, and proposal material. Preserve the project fully, but increase clarity, professionalism, and compositional cleanliness. The final image should feel persuasive, organized, and premium.`,
      'Para Reunião com Investidor': `Transform this image into a premium architecture visual suitable for investor or high-level stakeholder presentation. Preserve the project exactly, but make the image feel more authoritative, resolved, and valuable. The final result should transmit seriousness, quality, and confidence.`,
      'Para Cliente de Alto Padrão': `Transform this image into a luxurious yet refined architectural presentation tailored for a high-end client. Preserve the project with total fidelity, but elevate the atmosphere, materials, and visual confidence so the image feels undeniably premium, elegant, and worth investing in.`,
      'Para Escritório Internacional': `Transform this image into a premium international-standard architectural visual. Preserve the original project exactly, but refine the presentation so it looks as if it came from a globally recognized office — disciplined, elegant, materially sophisticated, and visually mature.`,
      'Para Concorrência ou Concurso': `Transform this image into a refined competition-grade architectural visual. Preserve the project exactly, but give it stronger authorship, visual rigor, atmospheric discipline, and compositional power. The final image should feel strong enough to represent the project in a selective architectural context.`,
      'Para Encantar na Primeira Impressão': `Transform this image into a premium architecture visual designed to create an immediate emotional impact. Preserve the design exactly, but make the image more beautiful, more memorable, more polished, and more emotionally attractive from the first second.`,
      'Para Mostrar Valor Percebido': `Transform this image into a presentation-grade architectural visual that clearly increases perceived value. Preserve the project fully, but make the architecture feel more expensive, more refined, and more professionally resolved through premium realism and elegant atmosphere.`,
      'Para Vender sem Parecer Forçado': `Transform this image into a persuasive architectural visual with subtle commercial strength. Preserve the project exactly, but make the image more desirable and easier to trust without artificial hype. The final result should sell through quality, not through exaggeration.`,
      'Para Hero Shot de Fachada': `Transform this image into a true façade hero shot. Preserve the project with full rigor, but strengthen visual hierarchy, premium impact, material richness, and focal clarity. The final image should feel iconic and worthy of being the main image of the project.`,
      'Para Capa de Portfólio': `Transform this image into a cover-worthy portfolio visual. Preserve the project exactly, but elevate its visual authority, simplicity, elegance, and material strength so the image can represent the entire body of work with confidence.`,
      'Para Redes com Impacto Sofisticado': `Transform this image into a premium social-media-ready architecture visual with sophisticated impact. Preserve the project fully, but make the image more elegant, cleaner, and more visually immediate, with strong first-look desirability and no cheap digital effects.`,
      'Para Fechamento de Apresentação': `Transform this image into a refined closing image for an architectural presentation. Preserve the project exactly, but give the visual more emotional weight, elegance, and memorable atmosphere, so it feels like the right final impression to leave with a client or audience.`,
      'Corrigir Imagem Artificial': `Refine this image by removing any artificial or obviously AI-generated qualities while preserving the project exactly. Correct fake textures, strange reflections, plastic materials, awkward light behavior, overly perfect surfaces, and excessive sharpness. The final image must feel natural, premium, and professionally photographed.`,
      'Corrigir Vegetação Genérica': `Enhance this image by replacing generic or artificial-looking vegetation with more refined, believable, architecturally coherent landscape elements. Preserve the project exactly, but make the greenery feel curated, healthy, elegant, and real.`,
      'Corrigir Iluminação Mal Resolvida': `Refine this image by correcting poorly resolved light behavior. Preserve the project, but improve exposure balance, light direction, shadow transitions, reflected light, highlight discipline, and ambient coherence. The final image should feel professionally lit and physically believable.`,
      'Corrigir Profundidade Fraca': `Transform this image into a more spatially convincing architectural photograph by strengthening depth, layering, and atmospheric reading. Preserve the design exactly, but make the image feel less flat and more physically immersive.`,
      'Corrigir Materiais Sem Vida': `Enhance this image by giving the materials more life, more tactile presence, and more believable surface richness, while preserving their original identity. The goal is to remove dead, flat, or lifeless surfaces and replace them with a premium material reality.`,
      'Refinamento Final de Luxo': `Apply a final luxury-grade refinement pass to this image. Preserve the project exactly, but tune every major visual dimension — light, materials, contrast, depth, reflection, atmosphere, and polish — so the final result feels exceptionally premium and fully resolved.`,
      'Visual com Mais Calor Humano': `Transform this image into a more human, warm, and emotionally inviting architectural visual while preserving the original project. Use richer material warmth, softer tonal transitions, and a more welcoming atmosphere, without losing sophistication.`,
      'Visual com Mais Força Arquitetônica': `Transform this image into a more architecturally powerful visual. Preserve the design, but increase the sense of geometry, structure, material gravity, and visual authority. The image should feel more decisive, more intentional, and more memorable.`,
      'Visual com Mais Leveza': `Transform this image into a lighter, cleaner, more breathable architectural photograph. Preserve the project exactly, but introduce more visual air, softer transitions, lighter mood, and a more relaxed premium elegance. The final image should feel easier, fresher, and more graceful.`,
      'Visual com Mais Densidade': `Transform this image into a denser, richer, more atmospheric architectural visual. Preserve the project exactly, but create more visual weight through stronger contrast, deeper tonal richness, more tactile material presence, and more emotional depth. The final result should feel intense, sophisticated, and memorable.`,
      'Fachada Mais Vendável': `Transform this façade into a more sellable premium architectural image. Preserve the project faithfully, but improve clarity, desirability, warmth, material richness, and first-glance appeal. The final image should feel easier to approve, easier to love, and easier to sell.`,
      'Interior Mais Desejável': `Transform this interior into a more desirable premium architectural image. Preserve the original design, but increase visual comfort, elegance, softness, and premium realism so the space feels more emotionally attractive and more livable.`,
      'Chuva Noturna de Luxo': `Transform this image into a premium rainy night architectural scene. Preserve the project exactly, but use elegant wet reflections, layered warm lighting, soft rain atmosphere, and a luxurious cinematic calm. The result should feel sensual, premium, and fully believable.`,
      'Manhã Tropical Brasileira': `Transform this image into a premium tropical Brazilian morning architectural photograph. Preserve the project with full fidelity, but use fresh clear daylight, healthy vegetation, warm-modern atmosphere, and rich natural openness. The final image should feel alive, optimistic, and authentically Brazilian.`,
      'Noite Fria Contemporânea': `Transform this image into a refined cool-toned contemporary night architectural photograph. Preserve the project exactly, but use colder ambient tones, precise artificial lighting, crisp material response, and a globally sophisticated mood. The result should feel premium, controlled, and deeply contemporary.`,
      'Editorial com Chuva Leve': `Transform this image into an editorial architectural scene with light rain and sophisticated atmosphere. Preserve the project completely, but soften the environment, enrich pavement reflections, and create a calm, intelligent, cinematic softness. The final image should feel poetic yet premium.`,
      'Sofisticado sem Escurecer Demais': `Transform this image into a more sophisticated architectural visual without making it overly dark or dramatic. Preserve the project exactly, but elevate the image through quiet luxury, elegant tonal control, balanced light, and restrained premium atmosphere. The result should feel polished and upscale without losing accessibility.`,
      'Simples e Muito Bem Resolvido': `Transform this image into a simpler, cleaner, but extremely well-resolved architectural photograph. Preserve the design with total fidelity, reduce visual excess, clarify surfaces, improve light discipline, and make the architecture feel more intelligent, more intentional, and more beautiful through simplicity.`,
      'Sofisticado e Brasileiro ao Mesmo Tempo': `Transform this image into a premium architectural visual that feels simultaneously sophisticated, warm, contemporary, and unmistakably Brazilian. Preserve the project exactly, but reinforce tropical-modern elegance, tactile materials, indoor-outdoor fluidity, and a confident architectural atmosphere. The final image should feel locally rooted and globally relevant.`,
      'Prompt de Encantamento Final': `Transform this image into a visually unforgettable premium architectural photograph, preserving the original project with total rigor while elevating beauty, realism, atmosphere, light, and material response to their most compelling level. The final image must feel emotionally magnetic, technically excellent, architecturally mature, and worthy of impressing elite clients in Brazil and abroad.`,
    }),
    []
  );

  const categories = [
    {
      id: 'mestres',
      image: '/images/render-casa-01.jpg',
      title: 'Prompts Mestre e Preservação',
      subtitle: 'A base técnica da biblioteca. Aqui estão os prompts para preservar o projeto, elevar a apresentação e dar maturidade arquitetônica à imagem.',
      prompts: [
        'Prompt Mestre Universal de Arquitetura','Preservação Absoluta do Projeto','Composição Intocável','Materiais Fiéis ao Projeto','Realismo sem Redesign','Fotografia Profissional de Arquitetura','Refinamento Editorial Sofisticado','Textura Nobre e Tátil','Imagem com Mais Presença e Autoridade','Render para Fotografia Real','Clareza Premium sem Exagero','Atmosfera de Revista Internacional','Arquitetura com Linguagem de Luxo Discreto','Controle Total de Luz e Material','Visual para Cliente Exigente','Minimalismo Premium Realista','Sofisticação Brasileira Contemporânea','Arquitetura com Autoridade Visual','Conversão Premium para Portfólio','Base Técnica para Qualquer Cena'
      ],
    },
    {
      id: 'horarios',
      image: '/images/render-fachada-02.jpg',
      title: 'Horários do Dia e Controle de Luz',
      subtitle: 'Variações completas de manhã, golden hour, entardecer, hora azul, noite, chuva e pós-chuva para mudar o caráter da cena com sofisticação.',
      prompts: [
        'Nascer do Sol Suave','Manhã Clara e Fresca','Luz de Meio da Manhã Elegante','Meio-Dia Limpo e Preciso','Tarde Clara e Sofisticada','Golden Hour Quente','Fim de Tarde Sofisticado','Entardecer Editorial','Início da Hora Azul','Hora Azul Clássica','Noite Elegante de Arquitetura','Noite Premium com Iluminação Quente','Manhã Fria e Sofisticada','Atmosfera Quente e Acolhedora','Atmosfera Fria e Contemporânea','Nublado Sofisticado','Pós-Chuva com Reflexos Nobres','Chuva Cinematográfica de Alto Padrão','Céu Tropical Vivo','Escuro Dramático com Controle'
      ],
    },
    {
      id: 'linguagem',
      image: '/images/sketch-casa-01.jpg',
      title: 'Clima, Atmosfera e Caráter Visual',
      subtitle: 'Prompts para definir a linguagem da imagem: sofisticada, simples, brasileira, viva, escura, editorial, comercial ou monumental.',
      prompts: [
        'Sofisticado Premium','Simples Elegante','Brasileiro Contemporâneo','Minimalista de Luxo','Escuro e Dramático','Claro e Acolhedor','Editorial de Revista','Comercial de Alto Impacto','Luxo Discreto Internacional','Residência Viva e Desejável','Sobriedade Arquitetônica','Atmosfera de Hospitality de Luxo','Atmosfera de Casa Brasileira de Alto Padrão','Elegância Monocromática','Atmosfera Quente Internacional','Atmosfera Fria Editorial','Arquitetura Mais Viva','Arquitetura Mais Sóbria','Visual Assinado por Grande Escritório','Visual de Obra Monumental'
      ],
    },
    {
      id: 'aplicacoes',
      image: '/images/unnamed-3.jpg',
      title: 'Aplicações Comerciais e de Apresentação',
      subtitle: 'Prompts voltados para cliente final, vendas, portfólio, capa, landing page, concurso, investidor e materiais de apresentação.',
      prompts: [
        'Para Cliente Final','Para Aprovação de Projeto','Para Portfólio do Escritório','Para Instagram Premium','Para Landing Page','Para Campanha Publicitária','Para Capa de Produto','Para Material Imobiliário','Para Folder de Apresentação','Para Reunião com Investidor','Para Cliente de Alto Padrão','Para Escritório Internacional','Para Concorrência ou Concurso','Para Encantar na Primeira Impressão','Para Mostrar Valor Percebido','Para Vender sem Parecer Forçado','Para Hero Shot de Fachada','Para Capa de Portfólio','Para Redes com Impacto Sofisticado','Para Fechamento de Apresentação'
      ],
    },
    {
      id: 'refino',
      image: '/images/render-fachada-01.jpg',
      title: 'Refinamento, Correção e Extras Criativos',
      subtitle: 'Prompts para corrigir defeitos, ajustar clima, sofisticar a cena e fechar a imagem com mais inteligência visual.',
      prompts: [
        'Corrigir Imagem Artificial','Corrigir Vegetação Genérica','Corrigir Iluminação Mal Resolvida','Corrigir Profundidade Fraca','Corrigir Materiais Sem Vida','Refinamento Final de Luxo','Visual com Mais Calor Humano','Visual com Mais Força Arquitetônica','Visual com Mais Leveza','Visual com Mais Densidade','Fachada Mais Vendável','Interior Mais Desejável','Chuva Noturna de Luxo','Manhã Tropical Brasileira','Noite Fria Contemporânea','Editorial com Chuva Leve','Sofisticado sem Escurecer Demais','Simples e Muito Bem Resolvido','Sofisticado e Brasileiro ao Mesmo Tempo','Prompt de Encantamento Final'
      ],
    },
  ];

  const bonusItems = [
    ['Bloco de Preservação de Projeto', 'Do not redesign, reinterpret, modernize, simplify, alter openings, change proportions, or replace the architectural language of the original project. Preserve the exact project identity.'],
    ['Bloco de Preservação de Enquadramento', 'Maintain the exact framing, same camera angle, same crop, same proportional presence of the architecture, and same compositional balance of the original image.'],
    ['Bloco de Materiais Fiéis', 'Preserve the original material palette exactly, including wood tone, concrete finish, stone character, metal tone, glass identity, and paint colors.'],
    ['Bloco de Realismo Fotográfico', 'Eliminate any artificial CGI appearance. The final result must feel like a real architectural photograph captured with a professional full-frame camera.'],
    ['Bloco de Luz Quente', 'Use elegant warm architectural lighting around 2700–3000K, with refined glow, soft highlights, and inviting premium atmosphere.'],
    ['Bloco de Luz Fria', 'Use a refined cool-toned architectural atmosphere with clean ambient light, subtle blue-grey tonality, and controlled highlights.'],
    ['Bloco de Hora Azul', 'Set the scene in the beginning of blue hour, with a luminous blue sky, visible ambient light, warm architectural lighting, and elegant twilight contrast.'],
    ['Bloco de Chuva', 'Add refined rainy atmosphere with wet surfaces, subtle reflections, elegant moisture, and believable environmental softness.'],
    ['Bloco de Pós-Chuva', 'Create a premium post-rain effect with reflective pavement, richer materials, cleaner air, and subtle cinematic atmosphere.'],
    ['Bloco de Vegetação Premium', 'Use curated, healthy, architecturally coherent landscaping. Avoid generic plants and preserve elegant visual control.'],
    ['Bloco de Portfólio', 'The final image must feel worthy of a high-end architecture portfolio or editorial publication.'],
    ['Bloco Comercial', 'The final image must feel persuasive, desirable, and commercially effective without losing realism or architectural integrity.'],
    ['Bloco de Luxo Discreto', 'Communicate luxury through restraint, material intelligence, and refinement — never through visual excess or decorative cliché.'],
    ['Bloco de Claridade Premium', 'Improve clarity and legibility while preserving natural softness and avoiding artificial over-sharpening.'],
    ['Bloco de Profundidade', 'Strengthen spatial depth, foreground-background separation, and atmospheric realism without using fake cinematic blur.'],
    ['Bloco de Reflexos Nobres', 'Use believable, elegant reflections on glass, wet surfaces, and metal, always supporting realism rather than distracting from architecture.'],
    ['Bloco de Sombras Sofisticadas', 'Use soft, coherent, premium shadows that reveal form and material quality without crushing detail.'],
    ['Bloco Editorial Internacional', 'The final result must feel suitable for an international architecture magazine, with mature restraint and premium realism.'],
    ['Bloco Brasileiro Contemporâneo', 'Reinforce a contemporary Brazilian architectural mood through warm materials, tropical-modern elegance, and indoor-outdoor sophistication.'],
    ['Bloco de Encerramento Premium', 'The final image must feel emotionally compelling, technically excellent, fully believable, and strong enough to impress elite clients in Brazil and abroad.'],
  ];

  const showcase = [
    {
      before: '/images/sketch-casa-01.jpg',
      after: '/images/render-casa-01.jpg',
      title: 'De base simples para apresentação premium',
      text: 'Aqui a lógica não é apenas “melhorar a imagem”. É preservar o projeto e elevar sua leitura para um nível digno de apresentação profissional.',
    },
    {
      before: '/images/render-fachada-01.jpg',
      after: '/images/render-fachada-02.jpg',
      title: 'De boa imagem para resultado memorável',
      text: 'A diferença entre uma cena correta e uma cena realmente forte está na direção de luz, na maturidade material e na elegância do clima visual.',
    },
  ];

  async function handleCopy(promptName) {
    const text = promptLibrary[promptName];
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPrompt(promptName);
      window.setTimeout(() => setCopiedPrompt(''), 1800);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="border-b border-white/10 bg-neutral-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <div>
            <div className="text-xs uppercase tracking-[0.28em] text-white/45">Acesso premium</div>
            <div className="mt-1 text-xl font-semibold tracking-tight">Sketch to Render Pro</div>
          </div>
          <div className="hidden gap-8 text-sm text-white/70 md:flex">
            <a href="#comecar" className="transition hover:text-white">Comece por aqui</a>
            <a href="#modulos" className="transition hover:text-white">Biblioteca</a>
            <a href="#exemplos" className="transition hover:text-white">Exemplos</a>
            <a href="#bonus" className="transition hover:text-white">Bônus</a>
          </div>
          <a href="#modulos" className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 transition hover:border-white/30 hover:text-white">
            Explorar biblioteca
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_40%)]" />
          <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-28">
            <div className="relative z-10">
              <div className="inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/60">
                Biblioteca reescrita com direção autoral
              </div>
              <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-white md:text-6xl md:leading-[1.05]">
                Uma biblioteca de prompts com linguagem de arquitetura de alto padrão, pronta para elevar o que você apresenta a clientes no Brasil e no exterior.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
                Aqui você não encontra comandos genéricos. Você encontra direção visual, controle de luz, refinamento material e linguagem de apresentação compatíveis com um arquiteto que opera em projetos grandes, clientes exigentes e imagens que precisam convencer de verdade.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#comecar" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-white/90">
                  Começar agora
                </a>
                <a href="#exemplos" className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/30 hover:text-white">
                  Ver exemplos visuais
                </a>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <div className="text-3xl font-semibold">100</div>
                  <div className="mt-2 text-sm text-white/60">prompts reescritos</div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <div className="text-3xl font-semibold">20</div>
                  <div className="mt-2 text-sm text-white/60">blocos de bônus</div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <div className="text-3xl font-semibold">5</div>
                  <div className="mt-2 text-sm text-white/60">grandes famílias de uso</div>
                </div>
              </div>
            </div>

            <div className="relative z-10">
              <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/30">
                <div className="grid gap-0 md:grid-cols-2">
                  <div className="border-b border-white/10 md:border-b-0 md:border-r">
                    <img src="/images/sketch-casa-01.jpg" alt="Imagem base simples" className="h-72 w-full object-cover" />
                    <div className="p-4">
                      <div className="text-xs uppercase tracking-[0.2em] text-white/40">Antes</div>
                      <div className="mt-2 text-sm text-white/75">Base simples, ainda sem força de apresentação.</div>
                    </div>
                  </div>
                  <div>
                    <img src="/images/render-casa-01.jpg" alt="Resultado final premium" className="h-72 w-full object-cover" />
                    <div className="p-4">
                      <div className="text-xs uppercase tracking-[0.2em] text-white/40">Depois</div>
                      <div className="mt-2 text-sm text-white/75">Imagem com direção visual, atmosfera e presença de arquitetura premium.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="comecar" className="border-b border-white/10 bg-neutral-900/50">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <div className="text-xs uppercase tracking-[0.24em] text-white/45">Como usar com inteligência</div>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                  Antes de sair copiando tudo, use a biblioteca como um arquiteto usa direção visual: com intenção clara.
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-white/65">
                  O maior ganho não está em testar cem coisas aleatoriamente. Está em escolher a família certa, somar os bônus corretos e conduzir a imagem para o clima, o horário e a linguagem visual que o projeto pede.
                </p>
              </div>
              <div className="grid gap-4">
                {startSteps.map((step, index) => (
                  <div key={step} className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="text-xs uppercase tracking-[0.2em] text-white/35">Passo {index + 1}</div>
                    <div className="mt-2 text-base leading-8 text-white/80">{step}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="modulos" className="border-b border-white/10">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
            <div className="max-w-3xl">
              <div className="text-xs uppercase tracking-[0.24em] text-white/45">Biblioteca principal</div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                Cada família foi pensada para resolver uma intenção visual real — não para ocupar espaço.
              </h2>
              <p className="mt-5 text-base leading-8 text-white/65">
                Você pode começar pelo prompt mestre, avançar para horário e luz, refinar a linguagem visual e então usar os blocos comerciais ou de correção conforme a necessidade da imagem e do cliente.
              </p>
            </div>

            <div className="mt-12 space-y-6">
              {categories.map((category) => (
                <div key={category.id} className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
                  <div className="grid gap-0 lg:grid-cols-[0.8fr_1.2fr]">
                    <div className="border-b border-white/10 lg:border-b-0 lg:border-r">
                      <img src={category.image} alt={category.title} className="h-full min-h-[220px] w-full object-cover" />
                    </div>
                    <div className="border-b border-white/10 px-6 py-6 md:px-8">
                      <div className="text-xs uppercase tracking-[0.2em] text-white/35">Família</div>
                      <h3 className="mt-2 text-2xl font-semibold tracking-tight">{category.title}</h3>
                      <p className="mt-3 max-w-3xl text-sm leading-7 text-white/60">{category.subtitle}</p>
                    </div>
                  </div>
                  <div className="grid gap-4 px-6 py-6 md:grid-cols-2 md:px-8 xl:grid-cols-4">
                    {category.prompts.map((prompt) => (
                      <div key={prompt} className="rounded-2xl border border-white/10 bg-neutral-900/60 p-4">
                        <div className="text-sm font-medium leading-7 text-white/85">{prompt}</div>
                        <div className="mt-4 flex gap-2">
                          <button onClick={() => handleCopy(prompt)} className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-neutral-950 transition hover:bg-white/90">
                            {copiedPrompt === prompt ? 'Copiado' : 'Copiar prompt'}
                          </button>
                          <button onClick={() => setSelectedPrompt(prompt)} className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/60 transition hover:border-white/20 hover:text-white">
                            Ver prompt
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="exemplos" className="border-b border-white/10 bg-neutral-900/50">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
            <div className="max-w-3xl">
              <div className="text-xs uppercase tracking-[0.24em] text-white/45">Exemplos de transformação</div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                A biblioteca foi escrita para mudar atmosfera, presença e valor percebido sem trair o projeto.
              </h2>
            </div>
            <div className="mt-12 space-y-8">
              {showcase.map((item) => (
                <div key={item.title} className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
                  <div className="grid gap-0 lg:grid-cols-2">
                    <div className="border-b border-white/10 lg:border-b-0 lg:border-r">
                      <img src={item.before} alt={`${item.title} antes`} className="h-80 w-full object-cover" />
                    </div>
                    <div>
                      <img src={item.after} alt={`${item.title} depois`} className="h-80 w-full object-cover" />
                    </div>
                  </div>
                  <div className="border-t border-white/10 px-6 py-5 md:px-8">
                    <h3 className="text-2xl font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-3 max-w-3xl text-sm leading-7 text-white/60">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="bonus" className="border-b border-white/10">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
              <div>
                <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] mb-6">
                  <img src="/images/unnamed-3.jpg" alt="Imagem de destaque dos bônus" className="h-72 w-full object-cover" />
                </div>
                <div className="text-xs uppercase tracking-[0.24em] text-white/45">Bônus e blocos de reforço</div>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                  Use estes blocos como um diretor criativo usa referências técnicas: para reforçar intenção, não para enfeitar o prompt.
                </h2>
                <p className="mt-5 text-base leading-8 text-white/65">
                  Eles servem para preservar enquadramento, materiais, luz, linguagem visual e atmosfera. Quando bem encaixados, fazem a imagem subir muito de nível sem bagunçar o projeto.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {bonusItems.map(([title, text]) => (
                  <div key={title} className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                    <div className="text-sm font-semibold text-white/85">{title}</div>
                    <div className="mt-3 text-sm leading-7 text-white/65">{text}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(255,255,255,0.12),transparent_38%)]" />
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.04]">
                <img src="/images/render-fachada-02.jpg" alt="Imagem final de fechamento" className="h-full min-h-[420px] w-full object-cover" />
              </div>
              <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-10 md:p-14">
                <div className="max-w-4xl">
                  <div className="text-xs uppercase tracking-[0.24em] text-white/45">Mensagem final</div>
                  <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                    O valor desta biblioteca não está só no volume. Está na qualidade da direção visual que ela coloca na sua mão.
                  </h2>
                  <p className="mt-6 max-w-3xl text-base leading-8 text-white/65">
                    Use esses prompts como quem dirige uma imagem de arquitetura com critério: preserve o projeto, escolha o clima certo, refine a luz, controle o material e entregue uma apresentação que pareça saída de um grande escritório — não de um teste aleatório de IA.
                  </p>
                </div>
                <div className="mt-10 flex flex-wrap gap-4">
                  <a href="#modulos" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-white/90">
                    Explorar biblioteca agora
                  </a>
                  <a href="#bonus" className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/30 hover:text-white">
                    Ver bônus e blocos extras
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {selectedPrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-8">
          <div className="max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-950 shadow-2xl shadow-black/40">
            <div className="flex items-start justify-between border-b border-white/10 px-6 py-5 md:px-8">
              <div>
                <div className="text-xs uppercase tracking-[0.2em] text-white/35">Prompt completo</div>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{selectedPrompt}</h3>
              </div>
              <button onClick={() => setSelectedPrompt(null)} className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/60 transition hover:border-white/20 hover:text-white">
                Fechar
              </button>
            </div>
            <div className="max-h-[65vh] overflow-y-auto px-6 py-6 md:px-8">
              <pre className="whitespace-pre-wrap text-sm leading-7 text-white/75">{promptLibrary[selectedPrompt]}</pre>
            </div>
            <div className="border-t border-white/10 px-6 py-5 md:px-8">
              <button onClick={() => handleCopy(selectedPrompt)} className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-white/90">
                {copiedPrompt === selectedPrompt ? 'Prompt copiado' : 'Copiar prompt completo'}
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t border-white/10 bg-neutral-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 text-sm text-white/45 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div>© Sketch to Render Pro — Biblioteca Premium</div>
          <div className="flex flex-wrap gap-6">
            <a href="#comecar" className="transition hover:text-white">Comece por aqui</a>
            <a href="#modulos" className="transition hover:text-white">Biblioteca</a>
            <a href="#exemplos" className="transition hover:text-white">Exemplos</a>
            <a href="#bonus" className="transition hover:text-white">Bônus</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// llms.txt: a short plain-text summary of the site for AI assistants and AI search
// (format from llmstxt.org). Built from the same data as the pages, so new articles appear here automatically.
import { site, brand, faq } from '../site';
import { posts } from '../blog';

const body = `# ${brand.name}

> Дизайн аватарок для Telegram-каналов, чатов, групп и ботов на заказ. Цена от 1500 ₽, срок 1–3 дня после согласования идеи. Дизайнер Влад Филипов, 7 лет опыта, более 600 сделанных аватарок.

- Заказ и вопросы: Telegram ${brand.telegramHandle} (${brand.telegram})
- ВКонтакте: ${brand.vk}
- Что делаем: статичные и анимированные аватарки, логотипы для каналов, оформление канала, чата и бота в одном стиле
- Файл отдаём 1200×1200 px, всё важное в центре круга

## Страницы

- [Главная: примеры работ, что входит, отзывы, вопросы](${site.url}/)
- [Блог о Telegram-каналах](${site.url}/blog/)

## Статьи

${posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}/): ${p.description}`).join('\n')}

## Частые вопросы

${faq.items.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}
`;

export const GET = () => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });

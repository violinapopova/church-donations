import type { APIRoute } from "astro";
import Stripe from "stripe";

export const prerender = false;

function json(body: unknown, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { "Content-Type": "application/json" },
	});
}

export const POST: APIRoute = async ({ request }) => {
	const key = import.meta.env.STRIPE_SECRET_KEY;
	if (!key) {
		return json({ error: "Плащането с карта още не е включено. Липсва тестовият ключ на Stripe." }, 503);
	}
	if (!key.startsWith("sk_test_")) {
		return json(
			{
				error:
					"Приемат се само тестови ключове, докато църквата няма собствен акаунт в Stripe. Истински дарения с карта още не се приемат.",
			},
			503,
		);
	}

	let amount = 0;
	try {
		const body = await request.json();
		amount = Number(body?.amount);
	} catch {
		return json({ error: "Невалидна сума." }, 400);
	}

	if (!Number.isFinite(amount) || amount < 1 || amount > 10000) {
		return json({ error: "Изберете сума от 1 до 10 000 евро." }, 400);
	}

	const cents = Math.round(amount * 100);
	const origin = new URL(request.url).origin;
	const stripe = new Stripe(key);

	try {
		const session = await stripe.checkout.sessions.create({
			mode: "payment",
			locale: "bg",
			line_items: [
				{
					quantity: 1,
					price_data: {
						currency: "eur",
						unit_amount: cents,
						product_data: {
							name: "Дарение за храм „Св. Пантелеймон“",
							description: "с. Церово",
						},
					},
				},
			],
			success_url: `${origin}/donate/thanks`,
			cancel_url: `${origin}/donate`,
		});

		if (!session.url) {
			return json({ error: "Stripe не върна страница за плащане." }, 502);
		}
		return json({ url: session.url });
	} catch {
		return json({ error: "Stripe отказа плащането. Проверете тестовия ключ." }, 502);
	}
};

import { NextRequest, NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';
import { auth } from '@/lib/auth/server';

const sql = neon(process.env.DATABASE_URL!);

export async function POST(req: NextRequest) {
  try {
    const { data: session } = await auth.getSession();
    if (!session?.user) {
      return NextResponse.json({ error: 'Pehle login karein' }, { status: 401 });
    }
    const userId = session.user.id;

    // Credits check karein
    let credits = 0;
    const creditRows = await sql`
      SELECT credits FROM user_credits WHERE user_id = ${userId}
    `;
    credits = creditRows[0]?.credits;
    if (credits === undefined) {
      await sql`
        INSERT INTO user_credits (user_id, credits) VALUES (${userId}, 5)
      `;
      credits = 5;
    }
    if (credits < 1) {
      return NextResponse.json({ error: 'Credits khatam. Pricing dekhein.' }, { status: 402 });
    }

    const formData = await req.formData();
    const personImage = formData.get('personImage') as File;
    const clothingImage = formData.get('clothingImage') as File;

    if (!personImage || !clothingImage) {
      return NextResponse.json({ error: 'Dono images chahiye' }, { status: 400 });
    }

    const cfFormData = new FormData();
    cfFormData.append('prompt', 'Take the person from image 0 and dress them in the clothing from image 1. Keep the face, pose, and background exactly the same. Only change the clothes.');
    cfFormData.append('input_image_0', personImage);
    cfFormData.append('input_image_1', clothingImage);
    cfFormData.append('width', '512');
    cfFormData.append('height', '512');

    const aiResponse = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/run/@cf/black-forest-labs/flux-2-klein-4b`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`,
        },
        body: cfFormData,
      }
    );

    if (!aiResponse.ok) {
      const err = await aiResponse.text();
      console.error('Cloudflare AI error:', err);
      return NextResponse.json({ error: 'AI try-on fail ho gaya. Dobara koshish karein.' }, { status: 500 });
    }

    const aiResult = await aiResponse.json();
    const rawImage = aiResult.result?.image || aiResult.image;

    if (!rawImage) {
      return NextResponse.json({ error: 'AI ne image generate nahi ki' }, { status: 500 });
    }

    const resultImage = `data:image/png;base64,${rawImage}`;

    await sql`
      INSERT INTO creations (user_id, result_image)
      VALUES (${userId}, ${resultImage})
    `;

    // Credit kam karein
    const updated = await sql`
      UPDATE user_credits SET credits = credits - 1 WHERE user_id = ${userId}
      RETURNING credits
    `;
    const creditsLeft = updated[0]?.credits ?? credits - 1;

    return NextResponse.json({ image: resultImage, creditsLeft });

  } catch (error) {
    console.error('Generate error:', error);
    return NextResponse.json({ error: 'Kuch masla ho gaya' }, { status: 500 });
  }
}
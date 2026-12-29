# UrbanThread | Maurya Shah
Independent concept store and performance marketing project. It uses AI-assisted development and generated campaign imagery. There is no inventory, payment processor, order database or fulfillment.

## Deploy
1. Extract the archive. Upload the contents of UrbanThread to a GitHub repo. Keep api and public together at the repository root.
2. Import the repository at https://vercel.com/new and select Other. No install or build command is needed. Set the output directory to public.
3. Add OWNER_PASSWORD to Production as a private environment variable. Use a unique random 24+ character ASCII password. Keep it out of Git. Deploy again after changing the value.
4. Open your production URL in a private window. Verify guest shopping without signing in. Open /api/owner and sign in with username owner and your password. Access is disabled if the password is missing or under 20 characters. This uses HTTP Basic authentication over HTTPS. Use a separate private browser window and close all private windows to end the session.
5. Local preview on Windows: open public/index.html in Chrome. The owner endpoint requires Vercel Functions. Use the deployed site to test it.

## Campaign walkthrough
Use Owner sign-in in the footer to make a link for UT-01 and creative monochrome_a. Open it in a new tab in the same browser. Compare with a second link for creative monochrome_b. The parameters identify creative variants, but collecting campaign reports requires a separate analytics setup.
Test View in 3D, drag horizontally, switch model, select a tee, choose size, add to bag, change quantity and finish the simulated checkout. The QR only encodes explanatory text. Refresh the owner page to see local events (newest first, UTC). All figures are simulated.
Optional test Pixel settings apply to this browser only. Use a dedicated test dataset and verify receipt in Meta Events Manager. PageView, ViewContent, AddToCart and InitiateCheckout are requested when enabled. Purchase is local only. The event history is local, not a report on other visitors. Clear site data to reset it. Avoid live sales ads. For portfolio promotion, disclose the concept in the ad and direct visitors to try the viewer.

## Editing
public/app.js contains the product list and cart. public/studio.js draws approximate parametric meshes and simplified graphics. Sizes are shopping choices and do not rescale the models. public/lookbook.webp is a three-column, two-row contact sheet. public/campaign.webp is the hero. api/owner.js handles the password check and campaign workspace.

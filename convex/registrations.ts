import { v } from "convex/values";
import { internal } from "./_generated/api";
import {
  internalAction,
  internalMutation,
  internalQuery,
  mutation,
  query,
} from "./_generated/server";

declare const process: { env: Record<string, string | undefined> };

export const register = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    company: v.optional(v.string()),
    role: v.optional(v.string()),
    whatBuilding: v.optional(v.string()),
  },
  returns: v.object({
    success: v.boolean(),
    message: v.string(),
    registrationId: v.optional(v.string()),
  }),
  handler: async (ctx, args) => {
    // Check if already registered
    const existing = await ctx.db
      .query("registrations")
      .withIndex("by_email", q => q.eq("email", args.email.toLowerCase()))
      .first();

    if (existing) {
      return {
        success: false,
        message:
          "This email is already registered. See you the June 26 weekend!",
        registrationId: undefined,
      };
    }

    const id = await ctx.db.insert("registrations", {
      name: args.name,
      email: args.email.toLowerCase(),
      company: args.company,
      role: args.role,
      whatBuilding: args.whatBuilding,
      confirmationSent: false,
      registeredAt: Date.now(),
    });

    // Schedule email sending
    await ctx.scheduler.runAfter(
      0,
      internal.registrations.sendConfirmationEmail,
      {
        registrationId: id,
      },
    );

    return {
      success: true,
      message: "You're in! Check your email for confirmation.",
      registrationId: id,
    };
  },
});

export const getRegistrationCount = query({
  args: {},
  returns: v.number(),
  handler: async ctx => {
    const registrations = await ctx.db.query("registrations").collect();
    return registrations.length;
  },
});

export const sendConfirmationEmail = internalAction({
  args: { registrationId: v.id("registrations") },
  handler: async (ctx, { registrationId }) => {
    const registration = await ctx.runQuery(
      internal.registrations.getRegistration,
      { registrationId },
    );

    if (!registration) {
      throw new Error("Registration not found");
    }

    const apiUrl = process.env.VIKTOR_SPACES_API_URL;
    const projectName = process.env.VIKTOR_SPACES_PROJECT_NAME;
    const projectSecret = process.env.VIKTOR_SPACES_PROJECT_SECRET;

    if (!apiUrl || !projectName || !projectSecret) {
      console.error("Viktor Spaces env vars not configured for email sending");
      return;
    }

    const htmlContent = `
      <div style="font-family: 'Inter', 'Helvetica Neue', sans-serif; max-width: 600px; margin: 0 auto; padding: 0; background-color: #121212; color: #ffffff;">
        <div style="padding: 48px 32px; text-align: center; border-bottom: 1px solid rgba(212, 160, 23, 0.3);">
          <div style="font-size: 12px; letter-spacing: 4px; color: #D4A017; margin-bottom: 16px; text-transform: uppercase;">Ship × Photon House</div>
          <h1 style="font-family: Georgia, 'Times New Roman', serif; font-size: 36px; font-weight: 400; margin: 0; letter-spacing: -1px;">You're In.</h1>
        </div>
        
        <div style="padding: 40px 32px;">
          <p style="color: rgba(255,255,255,0.8); font-size: 16px; line-height: 1.7; margin: 0 0 24px;">
            Hey ${registration.name},
          </p>
          <p style="color: rgba(255,255,255,0.7); font-size: 15px; line-height: 1.7; margin: 0 0 32px;">
            Your spot at Ship × Photon House is confirmed. 48 hours, no web, no mobile — just iMessage, WhatsApp, and SMS. Show up Friday morning, ship something agent-native by Sunday.
          </p>

          <div style="background: rgba(212, 160, 23, 0.08); border: 1px solid rgba(212, 160, 23, 0.25); border-radius: 12px; padding: 28px; margin: 0 0 32px;">
            <div style="font-size: 11px; letter-spacing: 3px; color: #D4A017; margin-bottom: 16px; text-transform: uppercase;">Event Details</div>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: rgba(255,255,255,0.5); font-size: 13px; width: 80px;">Dates</td>
                <td style="padding: 8px 0; color: #ffffff; font-size: 14px; font-weight: 500;">June 26–28, 2026</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: rgba(255,255,255,0.5); font-size: 13px;">Hours</td>
                <td style="padding: 8px 0; color: #ffffff; font-size: 14px; font-weight: 500;">Fri 10:00 AM → Sun 10:00 AM (48 hrs)</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: rgba(255,255,255,0.5); font-size: 13px;">Location</td>
                <td style="padding: 8px 0; color: #ffffff; font-size: 14px; font-weight: 500;">Photon House, San Francisco</td>
              </tr>
            </table>
          </div>

          <p style="color: rgba(255,255,255,0.5); font-size: 13px; line-height: 1.6; margin: 0;">
            Exact address goes out 48 hours before the event. Bring your laptop, your idea, and your taste.
          </p>
        </div>
        
        <div style="padding: 24px 32px; border-top: 1px solid rgba(255,255,255,0.08); text-align: center;">
          <p style="color: rgba(255,255,255,0.3); font-size: 11px; letter-spacing: 2px; text-transform: uppercase; margin: 0;">
            High Signal · Low Noise
          </p>
        </div>
      </div>
    `;

    const textContent = `Ship × Photon House — You're In!

Hey ${registration.name},

Your spot at the 48-hour Invisible Hack is confirmed.

Event Details:
- Dates: June 26–28, 2026
- Hours: Fri 10:00 AM → Sun 10:00 AM (48 hrs)
- Location: Photon House, San Francisco
- The Catch: No web. No mobile. Just iMessage, WhatsApp, and SMS.

Exact address goes out 48 hours before the event. Bring your laptop, your idea, and your taste.

— Ship × Photon House | High Signal · Low Noise`;

    try {
      const response = await fetch(`${apiUrl}/api/viktor-spaces/send-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project_name: projectName,
          project_secret: projectSecret,
          to_email: registration.email,
          subject:
            "Ship × Photon House — You're In for the 48-Hour Invisible Hack",
          html_content: htmlContent,
          text_content: textContent,
          email_type: "notification",
        }),
      });

      if (!response.ok) {
        const error = await response.text();
        console.error("Failed to send confirmation email:", error);
        return;
      }

      // Mark as sent
      await ctx.runMutation(internal.registrations.markConfirmationSent, {
        registrationId,
      });

      console.log(`Confirmation email sent to ${registration.email}`);
    } catch (error) {
      console.error("Error sending confirmation email:", error);
    }
  },
});

export const getRegistration = internalQuery({
  args: { registrationId: v.id("registrations") },
  returns: v.union(
    v.object({
      name: v.string(),
      email: v.string(),
      company: v.optional(v.string()),
      role: v.optional(v.string()),
      whatBuilding: v.optional(v.string()),
      confirmationSent: v.boolean(),
      registeredAt: v.number(),
    }),
    v.null(),
  ),
  handler: async (ctx, { registrationId }) => {
    const reg = await ctx.db.get(registrationId);
    if (!reg) return null;
    return {
      name: reg.name,
      email: reg.email,
      company: reg.company,
      role: reg.role,
      whatBuilding: reg.whatBuilding,
      confirmationSent: reg.confirmationSent,
      registeredAt: reg.registeredAt,
    };
  },
});

export const markConfirmationSent = internalMutation({
  args: { registrationId: v.id("registrations") },
  handler: async (ctx, { registrationId }) => {
    await ctx.db.patch(registrationId, { confirmationSent: true });
  },
});

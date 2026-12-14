import type { BlogPost } from "./index";

export const post: BlogPost = {
  slug: "are-photo-vault-apps-safe",
  title: "Are Photo Vault Apps Safe? How to Tell Before You Trust One",
  description:
    "Some photo vault apps encrypt your files and some only rename them. Here's what research found, and five checks to run before you trust one with private photos.",
  category: "Security",
  published: "2026-12-14",
  author: "aryan-kumar",
  related: ["/guides/spot-a-weak-calculator-vault", "/features/security-architecture", "/guides/hidden-album-vs-photo-vault"],
  body: `
Some photo vault apps are safe and some are not, and the app's name or icon won't tell you which. What decides it is whether your files are actually encrypted, who holds the key, and what the app sends off your phone. You can check all three before you put anything private inside.

Here is what published research found, and the checks that tell a real vault from a hiding place.

## What research found when it opened vault apps

The most direct evidence is a 2022 academic study, [Casing the Vault](https://gangw.web.illinois.edu/vault.pdf), from researchers at the University of Illinois Urbana-Champaign. They analysed 20 popular vault apps. Two things stand out, and both come with a caveat: the study was done on **Android**, not iPhone, and it looked at apps from before 2022.

- **Most disguises failed.** The authors report that most apps "do not adequately implement/configure their disguises". For example, only 3 of the 20 kept their disguise in the phone's app list.
- **Most files were easy to get at.** Someone with rudimentary knowledge of the Android file system could recover private files from 15 of the 20 apps without rooting the phone. Only 5 of the 20 used any encryption scheme at all.

The authors also found apps that only changed a file's extension or added a header, and one that left files in plain text. Seven apps stored their PIN or recovery email in readable form.

The lesson isn't that every vault is weak. It's that "vault" is a label anyone can put on an app, and some apps behind it do little more than move files into a folder. The same research found a spread from nothing to real encryption, so you have to look.

## Five checks before you trust one

### 1. Does it say it encrypts, and how?

"Hidden" and "locked" aren't encryption. A trustworthy app names what it uses, such as AES-256-GCM, and what turns your code into a key. If the listing and website never mention encryption, assume files sit in a private folder with a lock screen in front. Our guide on [spotting a weak calculator vault](/guides/spot-a-weak-calculator-vault) lists the wording to watch for.

### 2. Can the developer get you back in?

If a reset email or a support chat can recover your vault, then somebody other than you holds a way in. That may be convenient, but it means the files are not protected from the company, or from anyone who breaks into its systems. A safer design lets you recover with something only you hold, and tells you plainly that if you lose it, the files are gone.

### 3. What does the privacy label say?

Every App Store listing has a privacy section. Apple says the details are provided by developers: its [guidance for developers](https://developer.apple.com/app-store/app-privacy-details/) says they must report their own practices, and its [support page on privacy labels](https://support.apple.com/en-us/102399) says the information is self-reported by the developer. That makes it a useful claim to read, not proof. Look for whether the app collects data linked to you, or uses data to track you. A vault that works entirely on your phone has little reason to collect either. Apple's definition of "collect" means data sent off the device, so on-device processing doesn't have to be listed.

### 4. Does it need an account, ads or extra permissions?

A vault has no need for your contacts or your location. Ads mean third-party code running inside an app that holds your most private files. An account can mean your files, or at least data about them, live on someone else's server. Each of these isn't automatically unsafe, but each is a reason to read more before you decide.

### 5. Where do the files go besides the vault?

Check this one even for good apps. Apple says an iCloud Backup includes [app data for the apps you've downloaded](https://support.apple.com/en-us/108770), apart from data already synced elsewhere. If a vault's files are included in that backup, they are copied off your phone, and their protection depends on how the app encrypted them. A good vault says plainly whether it is excluded from backups, and what that means if you lose your phone.

Importing is the other leak. Most vaults copy files in and leave the originals in Photos. Delete them there, then empty **Recently Deleted**, or the "private" photo is still in your library. Our guide on [moving photos between vault apps](/guides/move-photos-between-vault-apps) covers the same clean-up.

## What even a good vault can't do

A well-built vault protects the files at rest. It can't protect you from:

- someone watching you enter your code,
- a phone compromised by spyware while the vault is open,
- a recovery phrase or password you wrote down somewhere others can find it,
- photos you share out of the vault into an app that doesn't encrypt them.

It also doesn't make the Photos app's own Hidden album any stronger. If you are deciding between the two, [hidden album vs a photo vault](/guides/hidden-album-vs-photo-vault) explains what each one covers.

## How PrivateRoll measures up against these checks

We make PrivateRoll, so weigh this section accordingly, and hold us to the same list. Here is how it answers the five checks, as described on our [security page](/features/security-architecture):

- **Encryption:** files use AES-256-GCM, with a key derived from your pattern using PBKDF2-SHA256 and a secret kept in the iPhone's Keychain.
- **Recovery:** we can't reset a pattern, because we never have it. The recovery phrase shown when you make a vault is the only way back in, and it works only on the same iPhone.
- **Data collection:** PrivateRoll has no servers and no account.
- **Backups:** vaults are excluded from iCloud and computer backups. The trade-off is that files can't be restored if the phone is lost, reset or replaced.
- **Originals:** importing doesn't delete anything from Photos, so you do that yourself.

Other apps may meet these checks too. The point of the list is that you can run it on any of them. The app isn't on the App Store yet, so when it is, check its listing against these same questions.

## A quick test that costs nothing

Before you put real photos in any vault, add one harmless test photo. Then delete and reinstall the app without restoring a backup. If the photo comes back without you entering anything, it was stored somewhere with a way back in. If it's gone, the vault depended on something that only existed on that phone, which is what you want from a vault that has no back door.
`,
  faq: [
    {
      q: "Are photo vault apps safe to use?",
      a: "It depends on the app. A 2022 study of 20 Android vault apps found that only 5 used any encryption, so check whether an app names its encryption, who can recover your files, and what its privacy label says.",
    },
    {
      q: "Can someone find a vault app on my iPhone?",
      a: "Often, yes. Apps appear in the App Library, search and Settings unless you hide them, and a disguised icon doesn't change what the app is. The same research found most disguises on Android were easy to see through.",
    },
    {
      q: "Is a vault app safer than the Hidden album in Photos?",
      a: "A vault with real encryption and its own lock protects against someone who knows your phone's passcode, which the Hidden album doesn't. A vault that only moves files to a folder may not be better.",
    },
    {
      q: "Are App Store privacy labels checked by Apple?",
      a: "Apple's support page says the information is self-reported by the developer, and developers are responsible for keeping it accurate. Treat the label as the developer's claim, not a verified fact.",
    },
  ],
};

export const SITE_NAME = "Joe's Website"
export const SITE_URL = 'https://joegxu.com'
export const AUTHOR = 'Xu GuanZhou'
export const NICKNAME = 'Joe'

export const LOCATION = 'Atlanta, GA, USA'
export const PHONE_NUMBER = '+1-480-570-5798'
export const EMAIL_ADDRESS = 'joegxu22@gmail.com'

export const PERSONAL_STATEMENT =
  'Hello, my name is 徐冠舟, but you can call me Joe! A curious person who good for a story or two; currently shaping my professional career; inquisitive, laidback, and also driven. Thoughtful of the past, feeling in the moment, and foolishly optimistic about the future.'
export const TAGLINE = '*Heart of a Rebel, Soul of a Tool - (╯°□°）╯︵ ┻━┻ | ┬──┬◡ﾉ(° -°ﾉ)'
export const ABOUT =
  'Born in the Far East (China), raised in the Southwest (Phoenix), studied in the deep South (Alabama). A philosopher by heart, an engineer by trade. Adding value to the world by clearing the way for machines.'

// Google Apps Script web app in the xucapitalllc.com account
// (code in apps-script/contact-form.gs).
export const CONTACT_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbxsyrVFHRWUQaceiYbBMMmZhXTmXxsW48_AOnrjEZu0UPNTwxJx6MLapuwAB9Suzt5coQ/exec'

export const BUILD_DATE = __BUILD_DATE__

/** "2026-12-14" -> "14 Dec 2026" */
export function formatDate(iso: string) {
  const [year, month, day] = iso.split('-')
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return `${day} ${months[Number(month) - 1]} ${year}`
}

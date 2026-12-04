/**
 * Protect hub: the FAQ shown on the page (round 15, FAQ triage applied).
 *
 * The old long-form sections were consolidated into these questions. The
 * answers are the sections' own text, joined, not shortened. `links` point to
 * the treatment page or post that answers the topics that moved off the hub.
 * The crawler block and the FAQPage data are built from this same list, so
 * what search engines read is what visitors see.
 *
 * `a` is PLAIN TEXT (blank line = new paragraph). No markup.
 */
export default {
  "path": "services/protect",
  "sections": [],
  "faqs": [
    {
      "q": "What everyday dental care do you offer in Petaling Jaya?",
      "a": "Most dental problems start small and quiet. A cavity does not hurt at first. Gum disease can go on for years with nothing more than a little bleeding when you brush. By the time a tooth aches, the problem is usually bigger than it needed to be.\n\nThat is the reason for regular check-ups and cleaning. They help you keep your own teeth.\n\nOur clinic in Damansara Jaya looks after families from across Petaling Jaya.\n\nBrush twice a day with a fluoride toothpaste, and clean between your teeth once a day with floss or small brushes. Keep sugary food and drinks to mealtimes where you can, and drink water in between.\n\nTell your dentist about any change you notice: a tooth that has become sensitive, gums that bleed, a filling that feels rough, or a sore patch that has not healed after two weeks. Small things are much easier to treat early.",
      "links": [
        {
          "to": "/services/protect/check-up-cleaning",
          "label": "Check-up and cleaning: how often, scaling and polishing"
        },
        {
          "to": "/services/protect/fillings",
          "label": "Fillings"
        },
        {
          "to": "/services/protect/root-canal",
          "label": "Root canal treatment"
        },
        {
          "to": "/services/protect/wisdom-tooth",
          "label": "Wisdom teeth"
        },
        {
          "to": "/services/protect/crowns-bridges",
          "label": "Crowns and bridges"
        },
        {
          "to": "/services/protect/toothache-emergency",
          "label": "Toothache and emergencies"
        }
      ]
    },
    {
      "q": "I have not been to a dentist in years. Where do I start?",
      "a": "Start with a check-up. The dentist will examine your teeth and gums, tell you what was found and go through your choices with you. There is no judgement about how long it has been.\n\nA check-up is a conversation and an examination. The dentist asks about your general health, any medicines you take, and anything that has been bothering you.\n\nThe dentist then looks at each tooth, the gums, the tongue, the cheeks and the way your teeth bite together. X-rays may be taken where they are needed, because decay between teeth and problems under old fillings often cannot be seen by eye.\n\nAt the end, the dentist tells you what was found and what your choices are. If something needs doing, you will know what it is, why it matters and what can wait.\n\nIt does not matter how long it has been since your last visit. Many people stay away because they are worried about being judged. We would much rather see you now than later.",
      "links": [
        {
          "to": "/services/protect/check-up-cleaning",
          "label": "Check-up and cleaning"
        }
      ]
    },
    {
      "q": "Can I be seen on the same day if I am in pain?",
      "a": "Call or WhatsApp us during clinic hours. We try to offer a same-day appointment for people in pain.\n\nCall or WhatsApp us during clinic hours and tell us what is happening. We will try to give you a same-day appointment.\n\nGo to a hospital straight away if your face or neck is swelling quickly, you have a fever with swelling, or you find it hard to swallow or breathe.",
      "links": [
        {
          "to": "/services/protect/toothache-emergency",
          "label": "Toothache and emergencies"
        }
      ]
    },
    {
      "q": "Filling, root canal or crown: how do you decide which one a tooth needs?",
      "a": "It depends on how much of the tooth is damaged and whether the nerve inside is affected. The dentist decides after examining the tooth, usually with an X-ray, and explains the choices before anything is done.\n\nA filling repairs a tooth that has been damaged by decay or has chipped. The dentist numbs the area, removes the decayed part and rebuilds the tooth with a tooth-coloured material that is shaped to fit your bite.\n\nSmall cavities are quicker and simpler to treat than large ones, and they leave more of your own tooth in place. That is why a cavity found at a check-up, before it hurts, is good news in its own way.\n\nAfter a filling the tooth may feel a little sensitive to hot and cold for a short time. Tell us if your bite feels high or the sensitivity does not settle, because a small adjustment often solves it.\n\nWhen a tooth has lost a lot of its structure, a filling may not be strong enough. Your dentist may then talk to you about a crown, which covers and protects the whole tooth.\n\nInside every tooth is a soft core of nerves and blood vessels. Deep decay, a crack or a knock can let bacteria reach it. The tooth may then ache, throb, hurt when you bite, or react to heat. Sometimes there is swelling, and sometimes there is no pain at all.\n\nRoot canal treatment removes the infected tissue, cleans and shapes the inside of the roots, and seals them. The aim is to keep your own tooth instead of removing it.\n\nThe treatment is done under local anaesthetic. It can take more than one visit, depending on the tooth and the infection. A back tooth that has had root canal treatment often needs a crown afterwards to protect it from breaking.\n\nNot every tooth can be saved this way. Your dentist will examine the tooth, take X-rays and tell you plainly whether root canal treatment is likely to work or whether another option makes more sense.",
      "links": [
        {
          "to": "/services/protect/fillings",
          "label": "Fillings"
        },
        {
          "to": "/services/protect/root-canal",
          "label": "Root canal treatment: comfort, visits and crowns afterwards"
        },
        {
          "to": "/services/protect/crowns-bridges",
          "label": "Crowns and bridges"
        }
      ]
    }
  ]
};

# Munter Reduction Calculator

A German-language avalanche reduction-method calculator for Android and iPhone. Choose the forecast danger level, optionally adjust the hazard potential, and select the applicable reduction factors. The result updates immediately.

The app works offline after its initial setup. It does not retrieve avalanche forecasts or save your assessments.

## Install on your phone

Open the [app website](https://simsegoet.github.io/Munter-Reduktions-app/) once it has been published. The GitHub repository page contains the source code; installation uses the app website.

### Android

1. Open the app website in **Chrome**.
2. Wait for **“Offline bereit”** (offline ready).
3. Open the **⋮ menu** and choose **Install app**, **Install and create shortcut → Install**, or **Add to Home screen**, depending on your Chrome version.
4. Open the app using its new icon.

### iPhone

1. Open the app website in **Safari**.
2. Wait for **“Offline bereit”** (offline ready).
3. Tap **Share → Add to Home Screen → Add**. If offered, enable **Open as Web App**.
4. Open the app using its new icon.

Initial setup and updates require internet access. Calculations then run offline. Clearing browser data may require loading the app online again. If the website is unavailable, the repository owner needs to publish it first.

## How Munter’s reduction method works

Werner Munter’s professional reduction method uses the avalanche bulletin’s danger level as a starting point. Applicable terrain choices and group precautions reduce a numerical index by division. It is a supplementary check within a broader avalanche assessment.

The [Swiss Alpine Club’s explanation](https://www.sac-cas.ch/de/die-alpen/reduktionsmethode-ein-neues-werkzeug-zur-beurteilung-der-lawinengefahr-14303/) describes the starting values for levels 1–3, the calculation, and its limits.

### 1. Select the forecast danger level

Use the current avalanche bulletin applicable to your area and time.

| Forecast danger level | Initial hazard potential |
|---|---:|
| 1 · Gering / Low | 2 |
| 2 · Mäßig / Moderate | 4 |
| 3 · Erheblich / Considerable | 8 |
| 4 · Groß / High | 16 |

The potential doubles at each level in this model; see [bergundsteigen, p. 65](https://assets.bergundsteigen.com/2024/05/bergundsteigen-93-2015-4.pdf).

**Level 4 is included as a numerical extension in this app. A calculated result does not establish that the supplied reduction-factor scheme is applicable at level 4 or give clearance to proceed.**

### 2. Adjust the potential if appropriate

The numeric field starts at the forecast level’s default value. You can enter a higher or lower positive value based on your own assessment.

The official forecast level stays visible and unchanged. The app does not determine whether your adjustment is justified. Selecting a different forecast level resets the field to its default.

### 3. Select applicable reduction factors

The app follows the supplied reduction-factor chart:

| No. | Precaution or condition | Reduction factor |
|---|---|---:|
| **First-class: slope steepness** | | |
| 1 | Steepest slope section 35–39° (below 40°) | 2 |
| 2 | Steepest slope section around 35° | 3 |
| 3 | Steepest slope section 30–34° (below 35°) | 4 |
| **Second-class: terrain** | | |
| 4 | Avoid the northern sector NW–N–NE, including the boundaries | 2 |
| 5 | Avoid the northern half WNW–N–ESE, including the boundaries | 3 |
| 6 | Avoid the critical slope aspects and elevation zones named in the bulletin | 4 |
| 7 | Continuously skied slopes, such as a freeride slope | 2 |
| **Third-class: group precautions** | | |
| 8 | Large group (more than 4 people) with spacing | 2 |
| 9 | Small group (2–4 people) | 2 |
| 10 | Small group (2–4 people) with spacing | 3 |

Choose at most one alternative from each of **1–3**, **4–6**, and **8–10**. No. 7 is separately selectable.

At forecast level **3 · Erheblich**, a first-class factor is required, including after a manual potential reduction. In **wet snow**, all second-class factors (4–7) are deselected and disabled.

The supplied chart specifies at least 10 m spacing on ascent and much larger spacing on descent. Its wording “around 35°” is retained without inventing an exact boundary. Factor 7 does not mean that any visible tracks qualify a slope.

### 4. Read the result

**Residual-risk index = adjusted hazard potential ÷ product of the applicable reduction factors**

For example, level 3 starts at 8. With valid factors 4 and 2:

**8 ÷ (4 × 2) = 1**

If you increase the potential to 10, the same selections give:

**10 ÷ (4 × 2) = 1.25**

Within the method’s application range, a value **≤ 1** meets its numerical criterion; a value **> 1** does not. This is an index, not a percentage probability of an avalanche. Invalid or missing required inputs prevent a result.

## Limits

This calculator does not replace avalanche training, the full avalanche bulletin, or assessment of snow, terrain, and people on site. A low result is not a guarantee of safety. The method is a supplementary check, not a standalone decision to enter a slope. See the [Swiss Alpine Club’s discussion of its limits](https://www.sac-cas.ch/de/die-alpen/reduktionsmethode-ein-neues-werkzeug-zur-beurteilung-der-lawinengefahr-14303/).

The app cannot verify whether the selected factors match actual conditions. Reloading starts a new assessment.

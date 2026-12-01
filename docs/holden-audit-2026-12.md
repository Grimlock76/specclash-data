# Holden spec audit (v3.34, 1 Dec 2026)

Every Holden trim the app shows (735 make/model/year/trim rows) was matched to its
Carsales research page (sourced from Redbook) for the same series, badge and year.
In total 2,975 Carsales Holden variant pages were read.

## What changed

387 entries from VK (1984) to ZB (2020) were updated from Carsales. That covers
Commodore, Calais, Berlina, Ute, Statesman/Caprice WH–WN and Monaro V2/VZ.

- Power, torque, engine size and cylinders, gearboxes, drive, kerb weight (tare where
  kerb isn't listed) and price when new now come straight from Carsales.
- Fuel figures come from Carsales where listed. A missing city or highway figure is
  estimated from the published combined figure and marked `~`.
- 0-100 uses the Carsales figure where there is one. Otherwise it is an estimate
  marked `~`, scaled to the corrected power-to-weight ratio. Quarter-mile times and
  unlimited top speeds are estimates too and are now marked `~`.
- Limited editions (Thunder, Storm, Black) take the drivetrain of their base model.
  Their weight and price were left alone.
- New year entries were added where a year was borrowing a neighbouring year's data
  that Carsales shows is wrong: VF Ute SS/SV6 2014, 2016 and 2017 (the 2016–17
  cars are VF II with the 304 kW LS3).
- The VL Group A SS (1988 Walkinshaw) was set by hand to 5.0 V8, 180 kW / 380 Nm,
  5-speed manual, 1,415 kg, 0-100 6.9 s, $45,500 new. Sources: Carsales HSV page,
  CarExpert, GoAuto, CarAdvice. It had been listed as an RB30 turbo six.

Notable corrections (old → new):

| Car | Was | Now |
|---|---|---|
| VE II SS / Ute SS / Sportwagon SS 2010–12 | 6.2 LS3 317 kW / 570 Nm | 6.0 V8 270 kW / 530 Nm |
| VE II / VF Calais V V8 | 6.2 LS3 317 kW | 6.0 V8 260 kW / 517 Nm |
| VF Ute SS 2013–15 | 317 kW | 270 kW / 530 Nm |
| VZ SS / SV8 / Ute SS (LS1) | 270 kW / 530 Nm | 250 kW / 470 Nm (260 kW / 510 Nm L76 from MY06) |
| VZ Monaro CV8 / CV8-Z | 6.0 LS2 270 kW | 5.7 LS1 260 kW / 500 Nm |
| VT SS 1997–98 | 5.7 LS1 225 kW | 5.0 V8 179 kW |
| VT II SS | 225 kW / 461 Nm | 220 kW / 446 Nm |
| VY SS / SV8 | 225 kW | 235 kW (245 kW VY II) |
| VE / VZ SV6 and Calais V6 | 175 kW Alloytec | 195 kW (VE) / 190 kW (VZ) high-output V6 |
| ZB LT / RS | 1.5 turbo 3-cyl 121 kW | 2.0 turbo 191 kW / 350 Nm, 9-speed |
| ZB RS-V / VXR | 2.0 turbo | 3.6 V6 AWD 235 kW / 381 Nm |
| VN / VP / VR SS | 173–175 kW | 165 kW / 385 Nm |
| VL Calais Turbo | 157 kW / 340 Nm | 150 kW / 296 Nm |
| WH / WK / WL Caprice | 225 kW LS1 | 220 / 245 / 250 kW, matching the year |

## Not changed yet: needs a decision

**Trims that Holden never sold.** These need renaming or removing:

- HQ, HJ, HX, HZ Brougham. The Brougham ran HK–HG only.
- VK, VL, VN and VP "Statesman" and "Caprice". The Statesman name returned with the
  VQ in 1990.
- VY, VY II, VY Ute and VU Ute SV6. The SV6 badge arrived with the VZ.
- V2 Monaro CV8-Z. The CV8-Z was VZ only.
- VN SSE with a supercharged V6. Holden didn't offer a supercharged V6 until the VS
  Series II.
- VC and VH Berlina. The Berlina started with the VK.
- VK SL/E. The VK range was SL, Executive, Berlina and Calais.
- WN Caprice 2011–12. The WN launched in 2013, so those years were WM Series II.

**Not found on Carsales.** These may not exist, so check before posting:

- HG SS, VZ Storm sedan, VE Sportwagon Storm, VF and VF II Equipe, and the 2014 VF
  Sportwagon SS Black and SV6 Black (the Black editions were VF II).

**Pre-1984 cars (HK–HZ, Torana, VB–VH, early Statesman).** Carsales has little
power data for these, so they haven't been verified yet. The figures are
still the original estimates.

**VL SS (1986–88).** Carsales only lists the HDT SS Group A for the VL, so it was
left as is.

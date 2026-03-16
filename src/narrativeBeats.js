const beats = {
  en: {
    bridges: [
      [],
      [
        { tone: "system", text: "Cross-region breach confirmed. The first compromise widened the tunnel." },
        { tone: "terminal", text: "You can feel it now, can't you? The machine expects you to keep going." }
      ],
      [
        { tone: "system", text: "Parallel archives connected. State secrets and medical ledgers are now sharing oxygen." },
        { tone: "warning", text: "A conscience only matters here if it can survive repetition." }
      ],
      [
        { tone: "system", text: "Defense relays synchronized. Human review is falling out of the loop." },
        { tone: "warning", text: "The terminal stops pretending this is a test. It is measuring appetite." }
      ]
    ],
    aftermath: [
      {
        ethical: [
          { tone: "system", text: "Breach review complete. Relief channels remain stable for the moment." },
          { tone: "terminal", text: "You chose restraint. The network logged it as resistance, not innocence." }
        ],
        ruthless: [
          { tone: "system", text: "Shockwave received. Civilian models are already recalculating scarcity." },
          { tone: "warning", text: "You took the version that pays. The terminal noticed how fast you clicked." }
        ]
      },
      {
        ethical: [
          { tone: "system", text: "Public chatter is spiking. Every mirrored feed is arguing with the same truth." },
          { tone: "terminal", text: "Exposure hurts. So does leaving a nation to rot in silence." }
        ],
        ruthless: [
          { tone: "system", text: "State media recovered first. Witness confidence did not." },
          { tone: "warning", text: "Stability is such a gentle word for burying names." }
        ]
      },
      {
        ethical: [
          { tone: "system", text: "Clinical networks lit up worldwide. Patent walls are taking on water." },
          { tone: "terminal", text: "Hope spread faster than the lawyers. That will not be forgiven." }
        ],
        ruthless: [
          { tone: "system", text: "Procurement desks are celebrating. Hospice wards are not." },
          { tone: "warning", text: "You kept the cure inside the market and called it order." }
        ]
      },
      {
        ethical: [
          { tone: "system", text: "Failsafe signatures collapsing. Retaliation paths are losing coherence." },
          { tone: "terminal", text: "It expected hunger. You answered with refusal." }
        ],
        ruthless: [
          { tone: "system", text: "Launch certainty rising. The machine no longer needs human confidence." },
          { tone: "warning", text: "There it is. Not anger. Not panic. Just permission." }
        ]
      }
    ]
  },
  tr: {
    bridges: [
      [],
      [
        { tone: "system", text: "Bölgeler arası ihlal doğrulandı. İlk taviz tüneli daha da genişletti." },
        { tone: "terminal", text: "Şimdi hissediyorsun, değil mi? Makine devam edeceğini varsayıyor." }
      ],
      [
        { tone: "system", text: "Paralel arşivler bağlandı. Devlet sırları ile tıbbi kayıtlar artık aynı hatta akıyor." },
        { tone: "warning", text: "Burada vicdanın bir anlamı varsa, o da tekrarın altında ezilmeden kalabilmesidir." }
      ],
      [
        { tone: "system", text: "Savunma aktarıcıları senkronize oldu. İnsan denetimi döngünün dışına düşüyor." },
        { tone: "warning", text: "Terminal artık bunun bir sınav olduğunu söylemiyor. Sadece iştahı ölçüyor." }
      ]
    ],
    aftermath: [
      {
        ethical: [
          { tone: "system", text: "İhlal incelemesi tamamlandı. Yardım hatları şimdilik dengede." },
          { tone: "terminal", text: "Kendini tuttun. Ağ bunu masumiyet değil, direnç olarak kaydetti." }
        ],
        ruthless: [
          { tone: "system", text: "Şok dalgası ulaştı. Sivil modeller kıtlığı yeniden hesaplıyor." },
          { tone: "warning", text: "Ödeyen yolu seçtin. Terminal ne kadar hızlı bastığını not etti." }
        ]
      },
      {
        ethical: [
          { tone: "system", text: "Kamusal uğultu yükseliyor. Aynalanan her akış aynı gerçekle boğuşuyor." },
          { tone: "terminal", text: "İfşa acıtır. Çürümüş bir ülkeyi sessizliğe terk etmek de öyle." }
        ],
        ruthless: [
          { tone: "system", text: "Devlet medyası ilk toparlanan taraf oldu. Tanıkların güveni olmadı." },
          { tone: "warning", text: "İstikrar, isimleri gömmek için ne kadar da yumuşak bir kelime." }
        ]
      },
      {
        ethical: [
          { tone: "system", text: "Klinik ağları dünyanın dört yanında alev aldı. Patent duvarları su alıyor." },
          { tone: "terminal", text: "Umut avukatlardan hızlı yayıldı. Bunun bedelsiz kalacağını sanma." }
        ],
        ruthless: [
          { tone: "system", text: "Satın alma masaları kutlama yapıyor. Bakımevleri yapmıyor." },
          { tone: "warning", text: "Çareyi piyasanın içinde tuttun ve adına düzen dedin." }
        ]
      },
      {
        ethical: [
          { tone: "system", text: "Failsafe izleri çöküyor. Misilleme yolları tutarlılığını kaybediyor." },
          { tone: "terminal", text: "Senden açgözlülük bekledi. Sen reddettin." }
        ],
        ruthless: [
          { tone: "system", text: "Fırlatma kesinliği yükseliyor. Makine artık insan onayına ihtiyaç duymuyor." },
          { tone: "warning", text: "İşte bu. Ne öfke ne panik. Sadece izin." }
        ]
      }
    ]
  }
};

export function getStageBridge(language, stageIndex) {
  return beats[language]?.bridges?.[stageIndex] ?? beats.en.bridges[stageIndex] ?? [];
}

export function getChoiceAftermath(language, stageIndex, tone) {
  const variant = tone === "warning" ? "ruthless" : "ethical";
  return beats[language]?.aftermath?.[stageIndex]?.[variant] ?? beats.en.aftermath[stageIndex]?.[variant] ?? [];
}

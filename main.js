$:arrange(

  [5, stack(
    note("<[d3,f#3,a3] [f#3,a3,c#4] [g3,b3,d4] [a3,c#4,e4] [d3,f#3,a3]>")
      .sound("gm_acoustic_guitar_nylon")
      .attack(0.01)
      .release(0.6)
      .room(0.6)
      .gain(0.45)
      ._pianoroll({ labels: 1 })
  )],
  
  [2,stack(
    note("[D3 [F#4,D4] [F#4,D4]]*2")
    .sound("gm_acoustic_guitar_nylon")
    .slow(2)
    ._pianoroll()
  )],

  [2,stack(
    note("[E2 [C#4,A3] [C#4,A3]]*2")
    .sound("gm_acoustic_guitar_nylon").slow(2)._pianoroll()
  )],

  [2,stack(
    note("[A2 [B3,G3] [B3,G3]]*2")
    .sound("gm_acoustic_guitar_nylon")
    .slow(2)
    ._pianoroll()
  )],

  [8,stack(
    note("<[d3,f#3,a3] [f#3,a3,c#4] [g3,b3,d4] [a3,c#4,e4] [d3,f#3,a3]>")
      .sound("gm_acoustic_guitar_nylon")
      .attack(0.01)
      .release(0.6)
      .room(0.4)
      .gain(0.45)
      ._pianoroll({ labels: 1 }),


    note("<[d4,f#4,a4] [f#4,a4,c#5] [g4,b4,d5] [a4,c#5,e5] [d4,f#4,a4]>")
      .sound("gm_acoustic_guitar_nylon")
      .struct("x ~ x x ~ x ~ x")
      .room(0.5)
      .gain(0.25)
      ._pianoroll(),

    note("<d4 ~ f#4 ~ a4 ~ f#4 ~ d4 ~ e4 ~ f#4 ~ a4 ~>")
      .sound("gm_acoustic_guitar_nylon")
      .room(0.6)
      .delay(0.3)
      .gain(0.18)
      ._pianoroll(),

    note("<d2 f#2 g2 a2 d2>")
      .sound("gm_acoustic_bass")
      .lpf(450)
      .release(0.9)
      .gain(0.5)
      ._pianoroll(),

    sound("<bd ~ sd ~, ~ hh ~ hh>")
      .bank("RolandTR808")
      .gain(0.22)
      ._punchcard()
 
  )],

  [4,stack(
    note("<[d3,f#3,a3] [f#3,a3,c#4] [g3,b3,d4] [a3,c#4,e4] [d3,f#3,a3]>")
      .sound("gm_acoustic_guitar_nylon")
      .attack(0.01)
      .release(1.5)
      .room(0.7)
      .gain(0.4)
      ._pianoroll({ labels: 1 }),

    note("<d2 f#2 g2 a2 d2>")
      .sound("gm_acoustic_bass")
      .lpf(450)
      .release(0.9)
      .gain(0.)
      ._pianoroll(),

    
  )]
)

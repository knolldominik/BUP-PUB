<?php

class Termek {

    public string $nev;
    public string $kategoria;
    public string $allergenek;
    public float $alkohol;
    public string $osszetevok;
    public int $ar;
    public float $adag;
    public string $dieta;
    public bool $kiemelt;
    public bool $elerheto;

    public function __construct(array $adatok)
    {
        $this->nev = $adatok[0];
        $this->kategoria = $adatok[1];
        $this->allergenek = $adatok[2];
        // alkohol
        $this->osszetevok = $adatok[4];
        $this->ar = (int)$adatok[5];
        // adag
        $this->dieta = $adatok[7];
        $this->kiemelt = $adatok[8];
        $this->elerheto = $adatok[9];

        if ($adatok[3] == "-") $this->alkohol = 0;
        else $this->alkohol = (int)$adatok[3];

        if ($adatok[6] == "-") $this->adag = 0;
        else $this->adag = (float)$adatok[6];
    }
}
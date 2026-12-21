<?php

require_once 'Termek.php';

class TermekRepository {
    public array $termekek;

    public function __construct(array $adatok) {
        $this->termekek = array_map(fn($t) => new Termek($t), $adatok);
    }

    public function countItal() {
        return count(array_filter($this->termekek, fn($t) => $t-> alkohol != 0));
    }

    public function countEtel() {
        return count(array_filter($this->termekek, function($t) {
            return $t->kategoria == 'Snack' || $t->kategoria == 'Főétel' || $t->kategoria == 'Desszert';
        }));
    }
}
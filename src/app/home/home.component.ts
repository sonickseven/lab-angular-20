import { NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';


type charactersTypes= {
  name: string;
  power: number;
  id: string
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ NgClass],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {

  name = signal("");
  power = signal<number>(0);
  showAllCharacters = signal<boolean>(true);

  powerClasses = computed(()=>{
    return {
      "super-danger-power": false // in progress...
      // "super-danger-power": this.power() > 100
    }
  })

  characters = signal<charactersTypes[]>([
    {name: "Superman", power: 3000, id: "1"},
    {name: "Acuaman", power: 2500, id:  "2"},
    {name: "Spidey", power: 300, id:  "3"},
  ]);

  changeNameOfTitle(){
    this.name.set("Home Component has been changed");
  }

  changeTitle(newName: string){
    this.name.set(newName);
  }
  changePower(newPower: number){
    this.power.set(newPower);
  }

  addCharacter(){
    this.characters.update(old=>[...old, {name: this.name(), power: this.power(), id: (Math.random() * 1000).toFixed(0)}]);
  }

  showAllCharactersFn(){
    console.log("showAllCharactersFn called", this.showAllCharacters());
    this.showAllCharacters.update(old => !old);
  }

}

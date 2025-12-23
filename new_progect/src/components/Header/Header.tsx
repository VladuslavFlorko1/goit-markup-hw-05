import css from './Header.module.css';


function HeaderText(){
    return (
        <div className={css.container}>
            <h2 className={css.title}>Weekly Workout Tracker</h2>
            <p className={css.text}>Mark how your training went today.</p>
        </div>
    )
}

export default HeaderText
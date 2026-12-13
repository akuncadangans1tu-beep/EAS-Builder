using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class RestartScroll : MonoBehaviour
{
    public Animator anim;
    
    public void Restart()
    {
        anim.Play("ScrollAnimEASyPLUS", 0, 0f);
    }
}
